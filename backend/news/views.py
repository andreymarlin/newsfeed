'''
    File: backend/news/views.py
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 12.09.2025
    Description: Defines two Django REST API views:
    - NewsListAPIView for creating new news items with multipart form data support
    - NewsCreateAPIView for creating new items with multipart form data support
'''


from django.shortcuts import render, redirect
from django.core.paginator import Paginator
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from .models import News
from rest_framework import generics, parsers, filters
from .serializers import NewsSerializer


class NewsCreateAPIView(generics.CreateAPIView):
    queryset = News.objects.all()
    serializer_class = NewsSerializer
    parser_classes = [parsers.MultiPartParser, parsers.FormParser]

    @method_decorator(csrf_exempt)
    def dispatch(self, *args, **kwargs):
        return super().dispatch(*args, **kwargs)


class NewsListAPIView(generics.ListAPIView):
    queryset = News.objects.all()
    serializer_class = NewsSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['publish_date']
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context.update({"request": self.request})
        return context