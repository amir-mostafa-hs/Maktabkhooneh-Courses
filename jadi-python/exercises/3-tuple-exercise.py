# یک تاپل به نام coordinates بسازید که شامل مختصات نقطه A در صفحه باشد ( (4, 3) = a).
# سپس کدی بنویسید که مسافت این نقطه تا مبدا (0, 0) را محاسبه کند.
# برای محاسبه مسافت بین دو نقطه در صفحه مختصات از فرمول مسافت اقلیدسی استفاده کنید:
# distance = √((x₂ - x₁)² + (y₂ - y₁)²)

# Your Answer:
from math import pow, sqrt

start_point = (0, 0)
coordinates = (4, 3)

print(sqrt(pow(coordinates[0] - start_point[0], 2) + pow(coordinates[1] - start_point[1], 2)))