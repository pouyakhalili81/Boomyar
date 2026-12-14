
from django.db import models


class ChargeSetting(models.Model):

    class CalculationMethod(models.TextChoices):
        FIXED = "fixed", "مبلغ ثابت برای هر واحد"
        AREA = "area", "بر اساس متراژ"
        PERSON = "person", "بر اساس تعداد نفرات"
        EQUAL = "equal", "تقسیم مساوی بین واحدها"

    building = models.OneToOneField(
        "buildings.Building",
        on_delete=models.CASCADE,
        related_name="charge_setting",
        verbose_name="ساختمان"
    )

    calculation_method = models.CharField(
        max_length=10,
        choices=CalculationMethod.choices,
        default=CalculationMethod.FIXED,
        verbose_name="روش محاسبه شارژ"
    )

    default_amount = models.PositiveBigIntegerField(
        default=0,
        verbose_name="مبلغ پایه شارژ (تومان)"
    )

    due_day = models.PositiveSmallIntegerField(
        default=5,
        verbose_name="روز سررسید شارژ"
    )

    penalty_amount = models.PositiveBigIntegerField(
        default=0,
        verbose_name="جریمه دیرکرد (تومان)"
    )

    is_active = models.BooleanField(
        default=True,
        verbose_name="فعال"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"تنظیمات شارژ - {self.building.name}"

    class Meta:
        verbose_name = "تنظیمات شارژ"
        verbose_name_plural = "تنظیمات شارژ ساختمان‌ها"


class ChargePeriod(models.Model):
    building = models.ForeignKey(
        "buildings.Building",
        on_delete=models.CASCADE,
        related_name="charge_periods",
        verbose_name="ساختمان"
    )

    title = models.CharField(
        max_length=100,
        verbose_name="عنوان دوره"
    )

    year = models.PositiveSmallIntegerField(verbose_name="سال")
    month = models.PositiveSmallIntegerField(verbose_name="ماه")

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "دوره شارژ"
        verbose_name_plural = "دوره‌های شارژ"
        ordering = ["-year", "-month"]
        constraints = [
            models.UniqueConstraint(
                fields=["building", "year", "month"],
                name="unique_charge_period_per_building"
            )
        ]

    def __str__(self):
        return f"{self.building.name} - {self.title}"


class UnitCharge(models.Model):
    class Status(models.TextChoices):
        UNPAID = "unpaid", "پرداخت نشده"
        PARTIAL = "partial", "پرداخت ناقص"
        PAID = "paid", "پرداخت شده"

    period = models.ForeignKey(
        ChargePeriod,
        on_delete=models.CASCADE,
        related_name="unit_charges",
        verbose_name="دوره شارژ"
    )

    unit = models.ForeignKey(
        "buildings.Unit",
        on_delete=models.PROTECT,
        related_name="charges",
        verbose_name="واحد"
    )

    amount = models.PositiveBigIntegerField(
        verbose_name="مبلغ شارژ (تومان)"
    )

    paid_amount = models.PositiveBigIntegerField(
        default=0,
        verbose_name="مبلغ پرداخت‌شده (تومان)"
    )

    due_date = models.DateField(
        null=True,
        blank=True,
        verbose_name="تاریخ سررسید"
    )

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.UNPAID,
        verbose_name="وضعیت پرداخت"
    )

    description = models.TextField(
        blank=True,
        verbose_name="توضیحات"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "شارژ واحد"
        verbose_name_plural = "شارژ واحدها"
        constraints = [
            models.UniqueConstraint(
                fields=["period", "unit"],
                name="unique_unit_charge_per_period"
            )
        ]

    @property
    def remaining_amount(self):
        return max(self.amount - self.paid_amount, 0)

    def __str__(self):
        return f"{self.unit} - {self.period.title}"


class Payment(models.Model):

    class PaymentMethod(models.TextChoices):
        CASH = "cash", "نقدی"
        CARD = "card", "کارت به کارت"
        TRANSFER = "transfer", "واریز بانکی"
        ONLINE = "online", "پرداخت آنلاین"

    class Status(models.TextChoices):
        PENDING = "pending", "در انتظار تأیید"
        CONFIRMED = "confirmed", "تأیید شده"
        REJECTED = "rejected", "رد شده"

    charge = models.ForeignKey(
        UnitCharge,
        on_delete=models.PROTECT,
        related_name="payments",
        verbose_name="شارژ مربوطه"
    )

    paid_by = models.ForeignKey(
        "accounts.User",
        on_delete=models.PROTECT,
        related_name="payments",
        verbose_name="پرداخت‌کننده"
    )

    amount = models.PositiveBigIntegerField(
        verbose_name="مبلغ پرداخت (تومان)"
    )

    method = models.CharField(
        max_length=10,
        choices=PaymentMethod.choices,
        verbose_name="روش پرداخت"
    )

    tracking_code = models.CharField(
        max_length=100,
        blank=True,
        verbose_name="کد پیگیری"
    )

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="وضعیت تراکنش"
    )

    description = models.TextField(
        blank=True,
        verbose_name="توضیحات"
    )

    paid_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name="زمان پرداخت"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "پرداخت"
        verbose_name_plural = "پرداخت‌ها"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.amount} تومان - {self.charge.unit}"
