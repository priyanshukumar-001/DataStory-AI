import pandas as pd
import numpy as np
from scipy import stats
from typing import Dict, Any, List

def compute_statistics(df: pd.DataFrame) -> Dict[str, Any]:
    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    cat_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    
    stats_result: Dict[str, Any] = {}
    
    for col in numeric_cols:
        series = df[col].dropna()
        if len(series) == 0:
            continue
            
        q1 = float(np.percentile(series, 25))
        q3 = float(np.percentile(series, 75))
        iqr = q3 - q1
        
        stats_result[col] = {
            "count": int(len(series)),
            "sum": round(float(series.sum()), 2),
            "mean": round(float(series.mean()), 2),
            "median": round(float(series.median()), 2),
            "min": round(float(series.min()), 2),
            "max": round(float(series.max()), 2),
            "range": round(float(series.max() - series.min()), 2),
            "stdDev": round(float(series.std()), 2),
            "variance": round(float(series.var()), 2),
            "q1": round(q1, 2),
            "q3": round(q3, 2),
            "iqr": round(iqr, 2),
            "skewness": round(float(stats.skew(series)), 3) if len(series) > 2 else 0.0
        }
        
    # Correlations
    if len(numeric_cols) > 1:
        corr_matrix = df[numeric_cols].corr().fillna(0).round(3).to_dict()
        stats_result["correlations"] = corr_matrix
        
    return stats_result
