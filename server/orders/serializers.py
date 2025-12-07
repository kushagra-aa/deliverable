from rest_framework import serializers
from .models import DeliveryOrder


class DeliveryOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryOrder
        fields = '__all__'
        read_only_fields = ['cost', 'status', 'driver']
        extra_kwargs = {
            'business': {'required': False},
        }

    def create(self, validated_data):
        user = self.context['request'].user
        # If business user: user is business
        if user.role == 'BUSINESS':
            validated_data['business'] = user

        # If admin: business field is required
        if user.role == 'ADMIN':
            business = validated_data['business']
            if business.role != 'BUSINESS':
                raise serializers.ValidationError(
                    "Selected user is not a business user.")

        order = super().create(validated_data)
        order.cost = order.compute_cost()
        order.save()
        return order
