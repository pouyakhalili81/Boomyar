
from django.conf import settings
from django.db import models


class MaintenanceRequest(models.Model):

    class Category(models.TextChoices):
        ELEVATOR = "elevator", "آسانسور"
        WATER = "water", "تأسیسات آب"
        ELECTRICITY = "electricity", "برق"
        PLUMBING = "plumbing", "لوله‌کشی"
        PARKING = "parking", "پارکینگ و درب ورودی"
        CLEANING = "cleaning", "نظافت"
        OTHER = "other", "سایر موارد"

    class Priority(models.TextChoices):
        LOW = "low", "کم"
        NORMAL = "normal", "عادی"
        HIGH = "high", "زیاد"
        URGENT = "urgent", "فوری"

    class Status(models.TextChoices):
        NEW = "new", "ثبت شده"
        REVIEWING = "reviewing", "در حال بررسی"
        IN_PROGRESS = "in_progress", "در حال انجام"
        COMPLETED = "completed", "انجام شده"
        REJECTED = "rejected", "رد شده"

    unit = models.ForeignKey(
        "buildings.Unit",
        on_delete=models.PROTECT,
        related_name="maintenance_requests",
        verbose_name="واحد گزارش‌دهنده"
    )

    reported_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="maintenance_requests",
        verbose_name="گزارش‌دهنده"
    )

    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_maintenance_requests",
        verbose_name="مسئول رسیدگی"
    )

    title = models.CharField(
        max_length=200,
        verbose_name="عنوان درخواست"
    )

    description = models.TextField(
        verbose_name="شرح مشکل"
    )

    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.OTHER,
        verbose_name="دسته‌بندی"
    )

    priority = models.CharField(
        max_length=10,
        choices=Priority.choices,
        default=Priority.NORMAL,
        verbose_name="اولویت"
    )

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.NEW,
        verbose_name="وضعیت درخواست"
    )

    manager_note = models.TextField(
        blank=True,
        verbose_name="یادداشت مدیر"
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="تاریخ ثبت"
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="آخرین بروزرسانی"
    )

    completed_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name="تاریخ انجام"
    )

    class Meta:
        verbose_name = "درخواست تعمیرات"
        verbose_name_plural = "درخواست‌های تعمیرات"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

class MaintenanceImage(models.Model):
    request = models.ForeignKey(
        MaintenanceRequest,
        on_delete=models.CASCADE,
        related_name="images",
        verbose_name="درخواست تعمیرات"
    )

    image = models.ImageField(
        upload_to="maintenance/%Y/%m/",
        verbose_name="تصویر خرابی"
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="تاریخ بارگذاری"
    )

    def __str__(self):
        return f"تصویر درخواست {self.request_id}"

    class Meta:
        verbose_name = "تصویر خرابی"
        verbose_name_plural = "تصاویر خرابی"


class MaintenanceHistory(models.Model):
    request = models.ForeignKey(
        MaintenanceRequest,
        on_delete=models.CASCADE,
        related_name="history",
        verbose_name="درخواست تعمیرات"
    )

    changed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="تغییردهنده"
    )

    old_status = models.CharField(
        max_length=15,
        blank=True,
        verbose_name="وضعیت قبلی"
    )

    new_status = models.CharField(
        max_length=15,
        blank=True,
        verbose_name="وضعیت جدید"
    )

    note = models.TextField(
        blank=True,
        verbose_name="توضیحات تغییر"
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="زمان تغییر"
    )

    class Meta:
        verbose_name = "تاریخچه درخواست"
        verbose_name_plural = "تاریخچه درخواست‌ها"
        ordering = ["-created_at"]

    def __str__(self):
        return f"تاریخچه درخواست {self.request_id}"
