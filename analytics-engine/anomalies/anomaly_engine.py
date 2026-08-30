import pandas as pd
import numpy as np
from typing import Dict, Any, List

def detect_anomalies_engine(df: pd.DataFrame) -> List[Dict[str, Any]]:
    anomalies: List[Dict[str, Any]] = []
    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    cat_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    
    for col in numeric_cols:
        series = df[col].dropna()
        if len(series) < 5:
            continue
            
        q1 = np.percentile(series, 25)
        q3 = np.percentile(series, 75)
        iqr = q3 - q1
        
        if iqr <= 0:
            continue
            
        lower_bound = q1 - 1.5 * iqr
        upper_bound = q3 + 1.5 * iqr
        
        outliers = df[(df[col] < lower_bound) | (df[col] > upper_bound)]
        
        if len(outliers) > 0:
            max_outlier = outliers.loc[outliers[col].idxmax()]
            val = float(max_outlier[col])
            
            contributors = []
            for cat in cat_cols[:3]:
                contributors.append(f"{cat}: {max_outlier[cat]}")
                
            anomalies.append({
                "id": f"anom-py-{col.lower()}",
                "column": col,
                "type": "sudden_spike" if val > upper_bound else "statistical_outlier",
                "value": val,
                "expectedRange": f"{round(max(0, lower_bound), 1)} – {round(upper_bound, 1)}",
                "deviation": f"Extreme outlier in {col}",
                "severity": "high" if val > (q3 + 3.0 * iqr) else "medium",
                "description": f"Observed anomalous value of {val:,.2f} in column '{col}'. Expected range: {round(max(0, lower_bound), 1)} to {round(upper_bound, 1)}.",
                "possibleContributors": contributors,
                "recordsCount": int(len(outliers))
            })
            
    return anomalies[:8]
