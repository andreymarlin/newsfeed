'''
    File: backend/newsportal/urls.py
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 12.09.2025
    Description: the project's main URL configuration file
'''


from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from news.views import NewsListAPIView, NewsCreateAPIView


urlpatterns = [
    path('admin', admin.site.urls),

    path('api/news/', NewsListAPIView.as_view(), name='api-news-list'),
    path('api/news/create/', NewsCreateAPIView.as_view(), name='api-news-create'),

    path('', include('news.urls'))
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)