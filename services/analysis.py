import cv2
import numpy as np

def analizar_pie(image_path):
    img = cv2.imread(image_path, 0)

    _, thresh = cv2.threshold(img, 127, 255, cv2.THRESH_BINARY_INV)

    total_area = np.sum(thresh > 0)

    mid = thresh[:, int(thresh.shape[1]*0.3):int(thresh.shape[1]*0.7)]
    mid_area = np.sum(mid > 0)

    ratio = mid_area / total_area if total_area != 0 else 0

    if ratio > 0.5:
        return "Pie plano"
    elif ratio > 0.3:
        return "Pie normal"
    else:
        return "Pie cavo"