
from django.conf import settings
from django.db import models


class Building(models.Model):

    name = models.CharField(
        max_length=150,
        verbose_name="نام ساختمان"
    )

    address = models.TextField(
        verbose_name="آدرس کامل"
    )

    city = models.CharField(
        max_length=100,
        verbose_name="شهر"
    )

    province = models.CharField(
        max_length=100,
        blank=True,
        verbose_name="استان"
    )

    postal_code = models.CharField(
        max_length=10,
        blank=True,
        verbose_name="کد پستی"
    )

    phone = models.CharField(
        max_length=15,
        blank=True,
        verbose_name="شماره تماس ساختمان"
    )

    email = models.EmailField(
        blank=True,
        verbose_name="ایمیل ساختمان"
    )

    description = models.TextField(
        blank=True,
        verbose_name="توضیحات"
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="created_buildings",
        verbose_name="ایجادکننده"
    )

    is_active = models.BooleanField(
        default=True,
        verbose_name="فعال"
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="تاریخ ایجاد"
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="آخرین بروزرسانی"
    )

    class Meta:
        verbose_name = "ساختمان"
        verbose_name_plural = "ساختمان‌ها"
        ordering = ["-created_at"]

    def __str__(self):
        return self.name


class Block(models.Model):
    building = models.ForeignKey(
        Building,
        on_delete=models.CASCADE,
        related_name="blocks",
        verbose_name="ساختمان"
    )
    name = models.CharField(max_length=100, verbose_name="نام بلوک")
    code = models.CharField(max_length=20, blank=True, verbose_name="کد بلوک")
    is_active = models.BooleanField(default=True, verbose_name="فعال")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "بلوک"
        verbose_name_plural = "بلوک‌ها"
        ordering = ["name"]
        constraints = [
            models.UniqueConstraint(
                fields=["building", "name"],
                name="unique_block_name_per_building"
            )
        ]

    def __str__(self):
        return f"{self.building.name} - {self.name}"


class Floor(models.Model):
    block = models.ForeignKey(
        Block,
        on_delete=models.CASCADE,
        related_name="floors",
        verbose_name="بلوک"
    )
    number = models.IntegerField(verbose_name="شماره طبقه")
    name = models.CharField(max_length=100, blank=True, verbose_name="نام طبقه")

    class Meta:
        verbose_name = "طبقه"
        verbose_name_plural = "طبقات"
        ordering = ["number"]
        constraints = [
            models.UniqueConstraint(
                fields=["block", "number"],
                name="unique_floor_number_per_block"
            )
        ]

    def __str__(self):
        return self.name or f"طبقه {self.number}"


class Unit(models.Model):
    class Status(models.TextChoices):
        VACANT = "vacant", "خالی"
        OWNER = "owner", "ساکن مالک"
        TENANT = "tenant", "مستأجرنشین"

    floor = models.ForeignKey(
        Floor,
        on_delete=models.CASCADE,
        related_name="units",
        verbose_name="طبقه"
    )
    number = models.CharField(max_length=20, verbose_name="شماره واحد")
    area = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
        verbose_name="متراژ (متر مربع)"
    )
    bedrooms = models.PositiveSmallIntegerField(
        default=0,
        verbose_name="تعداد اتاق خواب"
    )
    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.VACANT,
        verbose_name="وضعیت سکونت"
    )
    description = models.TextField(blank=True, verbose_name="توضیحات")
    is_active = models.BooleanField(default=True, verbose_name="فعال")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "واحد"
        verbose_name_plural = "واحدها"
        ordering = ["number"]
        constraints = [
            models.UniqueConstraint(
                fields=["floor", "number"],
                name="unique_unit_number_per_floor"
            )
        ]

    def __str__(self):
        return f"واحد {self.number}"



class BuildingMembership(models.Model):

    class Role(models.TextChoices):
        MANAGER = "manager", "مدیر ساختمان"
        BLOCK_MANAGER = "block_manager", "مدیر بلوک"
        ACCOUNTANT = "accountant", "حسابدار"
        RESIDENT = "resident", "ساکن"

    building = models.ForeignKey(
        Building,
        on_delete=models.CASCADE,
        related_name="memberships",
        verbose_name="ساختمان"
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="building_memberships",
        verbose_name="کاربر"
    )

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.RESIDENT,
        verbose_name="نقش کاربر"
    )

    block = models.ForeignKey(
        Block,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="memberships",
        verbose_name="بلوک تحت مدیریت"
    )

    is_active = models.BooleanField(
        default=True,
        verbose_name="فعال"
    )

    joined_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="تاریخ عضویت"
    )

    class Meta:
        verbose_name = "عضویت در ساختمان"
        verbose_name_plural = "اعضای ساختمان"
        constraints = [
            models.UniqueConstraint(
                fields=["building", "user"],
                name="unique_user_per_building"
            )
        ]

    def __str__(self):
        return f"{self.user} - {self.building.name} ({self.get_role_display()})"
