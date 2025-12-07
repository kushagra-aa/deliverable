from django.db import models
from django.conf import settings


class DeliveryOrder(models.Model):
    STATUS_CHOICES = [
        ('CREATED', 'Created'),
        ('ACCEPTED', 'Accepted'),
        ('PICKED_UP', 'Picked Up'),
        ('ON_THE_WAY', 'On The Way'),
        ('DELIVERED', 'Delivered')
    ]

    business = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name="business_orders"
    )
    driver = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL,
        null=True, blank=True, related_name="driver_orders"
    )

    pickup_address = models.CharField(max_length=255)
    drop_address = models.CharField(max_length=255)
    customer_name = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    weight = models.FloatField()
    notes = models.TextField(blank=True)

    cost = models.FloatField(default=0)
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default='CREATED')

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    RATE_PER_KG = 20
    DRIVER_PERCENTAGE = 0.8

    def compute_cost(self):
        return self.weight * self.RATE_PER_KG

    def compute_driver_payout(self):
        return self.compute_cost() * self.DRIVER_PERCENTAGE
