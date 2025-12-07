from django.contrib import admin
from .models import DeliveryOrder


@admin.register(DeliveryOrder)
class DeliveryOrderAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'business',
        'driver',
        'pickup_address',
        'drop_address',
        'weight',
        'cost',
        'status',
        'created_at'
    )

    list_filter = ('status', 'business', 'driver')
    search_fields = ('pickup_address', 'drop_address',
                     'customer_name', 'phone')
    ordering = ('-created_at',)
