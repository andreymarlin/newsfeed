'''
    File: backend/news/serializers.py
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 12.09.2025
    Description: A serializer for the News model that handles a list of image URLs
    and supports creating a news item with multiple image uploads
'''


from rest_framework import serializers
from .models import News, NewsImage


class NewsSerializer(serializers.ModelSerializer):
    images_upload = serializers.ListField(
        child=serializers.ImageField(),
        write_only=True,
        required=False
    )
    images = serializers.SerializerMethodField()
    
    class Meta:
        model = News
        fields = ['id', 'title', 'body', 'publish_date', 'images', 'images_upload']

    def get_images(self, obj):
        request = self.context.get('request')
        if not request:
            return []
        return [image.image.url for image in obj.images.all()]
    
    def create(self, validated_data):
        uploaded_images = validated_data.pop('images_upload', [])
        news_instance = News.objects.create(**validated_data)
        for image in uploaded_images:
            NewsImage.objects.create(news=news_instance, image=image)
        return news_instance