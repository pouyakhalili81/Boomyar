
from django.conf import settings
from django.db import models


class Notification(models.Model):

    class NotificationType(models.TextChoices):
        MAINTENANCE = "maintenance", "درخواست تعمیرات"
        CHARGE = "charge", "شارژ ساختمان"
        PAYMENT = "payment", "پرداخت"
        ANNOUNCEMENT = "announcement", "اطلاعیه"
        GENERAL = "general", "عمومی"

    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notifications",
        verbose_name="دریافت‌کننده"
    )

    building = models.ForeignKey(
        "buildings.Building",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="notifications",
        verbose_name="ساختمان"
    )

    notification_type = models.CharField(
        max_length=20,
        choices=NotificationType.choices,
        default=NotificationType.GENERAL,
        verbose_name="نوع اعلان"
    )

    title = models.CharField(
        max_length=200,
        verbose_name="عنوان"
    )

    message = models.TextField(
        verbose_name="متن اعلان"
    )

    maintenance_request = models.ForeignKey(
        "maintenance.MaintenanceRequest",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="notifications",
        verbose_name="درخواست تعمیرات مرتبط"
    )

    is_read = models.BooleanField(
        default=False,
        verbose_name="خوانده شده"
    )

    read_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name="زمان مطالعه"
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="تاریخ ایجاد"
    )

    class Meta:
        verbose_name = "اعلان"
        verbose_name_plural = "اعلان‌ها"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.title} - {self.recipient}"
