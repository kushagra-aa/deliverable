from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import DeliveryOrder
from .serializers import DeliveryOrderSerializer
from .permissions import IsBusinessOrAdmin, IsDriver

ALLOWED_TRANSITIONS = {
    'CREATED': 'ACCEPTED',
    'ACCEPTED': 'PICKED_UP',
    'PICKED_UP': 'ON_THE_WAY',
    'ON_THE_WAY': 'DELIVERED',
}


class OrderViewSet(ModelViewSet):
    queryset = DeliveryOrder.objects.all().order_by('-created_at')
    serializer_class = DeliveryOrderSerializer

    def get_permissions(self):
        # Anyone authenticated can view/list
        if self.action in ['list', 'retrieve']:
            return [IsAuthenticated()]

        # Only BUSINESS and ADMIN can create
        if self.action == 'create':
            return [IsAuthenticated(), IsBusinessOrAdmin()]

        # Driver-only actions
        if self.action in ['accept', 'next_status']:
            return [IsAuthenticated(), IsDriver()]

        # fallback for update/delete (admin only if needed)
        return [IsAuthenticated()]

    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        params = self.request.query_params

        # FILTER BY ROLE
        if user.role == 'BUSINESS':
            queryset = queryset.filter(business=user)

        # DRIVER: if ?available=true → only show unaccepted orders
        if user.role == 'DRIVER':
            if params.get('available') == 'true':
                queryset = queryset.filter(status='CREATED')
            else:
                # Driver sees only orders assigned to them
                queryset = queryset.filter(driver=user)

        status = params.get('status')
        if status:
            queryset = queryset.filter(status=status)

        driver_id = params.get('driver')
        if driver_id:
            queryset = queryset.filter(driver_id=driver_id)

        business_id = params.get('business')
        if business_id:
            queryset = queryset.filter(business_id=business_id)

        return queryset

    @action(detail=True, methods=['post'])
    def accept(self, request, pk=None):
        if request.user.role != 'DRIVER':
            return Response({"error": "Only drivers can accept orders"}, status=403)
        order = DeliveryOrder.objects.get(pk=pk)
        if order.status != 'CREATED':
            return Response({"error": "Order cannot be accepted"}, status=400)

        order.driver = request.user
        order.status = 'ACCEPTED'
        order.save()
        return Response({"message": "Order accepted"})

    @action(detail=True, methods=['post'])
    def next_status(self, request, pk=None):
        order = DeliveryOrder.objects.get(pk=pk)
        current = order.status

        if current not in ALLOWED_TRANSITIONS:
            return Response({"error": "Already delivered"}, 400)

        order.status = ALLOWED_TRANSITIONS[current]
        order.save()
        return Response({"message": f"Status updated to {order.status}"})
