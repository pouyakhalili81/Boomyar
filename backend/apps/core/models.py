
from django.conf import settings
from django.db import models


class Announcement(models.Model):
    class Priority(models.TextChoices):
        NORMAL = "normal", "عادی"
        IMPORTANT = "important", "مهم"
        URGENT = "urgent", "فوری"

    building = models.ForeignKey(
        "buildings.Building",
        on_delete=models.CASCADE,
        related_name="announcements",
        verbose_name="ساختمان"
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="announcements",
        verbose_name="منتشرکننده"
    )

    title = models.CharField(max_length=200, verbose_name="عنوان اطلاعیه")
    content = models.TextField(verbose_name="متن اطلاعیه")

    priority = models.CharField(
        max_length=10,
        choices=Priority.choices,
        default=Priority.NORMAL,
        verbose_name="اولویت"
    )

    is_published = models.BooleanField(default=False, verbose_name="منتشر شده")
    publish_at = models.DateTimeField(null=True, blank=True, verbose_name="زمان انتشار")
    expires_at = models.DateTimeField(null=True, blank=True, verbose_name="تاریخ انقضا")

    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ایجاد")

    class Meta:
        verbose_name = "اطلاعیه"
        verbose_name_plural = "اطلاعیه‌ها"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
