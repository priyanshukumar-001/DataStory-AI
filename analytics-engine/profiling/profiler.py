import pandas as pd
import numpy as np
from typing import Dict, Any, List

def profile_dataframe(df: pd.DataFrame) -> Dict[str, Any]:
    row_count = len(df)
    col_count = len(df.columns)
    
    duplicate_rows = int(df.duplicated().sum())
    duplicate_percentage = round((duplicate_rows / row_count * 100), 2) if row_count > 0 else 0
    
    columns_meta = []
    total_missing = 0
    
    for col in df.columns:
        series = df[col]
        missing_count = int(series.isna().sum())
        total_missing += missing_count
        missing_pct = round((missing_count / row_count * 100), 2) if row_count > 0 else 0
        
        # Determine data type
        col_type = "text"
        if pd.api.types.is_numeric_dtype(series):
            col_type = "numeric"
        elif pd.api.types.is_datetime64_any_dtype(series):
            col_type = "datetime"
        elif pd.api.types.is_bool_dtype(series):
            col_type = "boolean"
        else:
            # Check if strings are dates or categories
            non_null = series.dropna().astype(str)
            unique_count = int(non_null.nunique())
            if unique_count <= max(20, int(row_count * 0.3)):
                col_type = "categorical"
            else:
                try:
                    pd.to_datetime(non_null.iloc[:10])
                    col_type = "datetime"
                except Exception:
                    col_type = "text"
                    
        col_info = {
            "name": str(col),
            "type": col_type,
            "missingCount": missing_count,
            "missingPercentage": missing_pct,
            "uniqueCount": int(series.nunique()),
            "sampleValues": [str(x) for x in series.dropna().iloc[:5].tolist()]
        }
        
        if col_type == "numeric":
            valid = series.dropna()
            if len(valid) > 0:
                col_info["min"] = float(valid.min())
                col_info["max"] = float(valid.max())
                col_info["mean"] = round(float(valid.mean()), 2)
                col_info["median"] = round(float(valid.median()), 2)
                col_info["stdDev"] = round(float(valid.std()), 2)
                
        columns_meta.append(col_info)
        
    total_cells = max(1, row_count * col_count)
    overall_missing_pct = round((total_missing / total_cells * 100), 2)
    
    quality_score = max(10, min(100, round(100 - (overall_missing_pct * 2.5) - (duplicate_percentage * 3.5))))
    
    return {
        "rowCount": row_count,
        "columnCount": col_count,
        "duplicateRows": duplicate_rows,
        "duplicatePercentage": duplicate_percentage,
        "qualityScore": quality_score,
        "columns": columns_meta
    }
