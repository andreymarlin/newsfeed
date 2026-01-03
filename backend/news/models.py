'''
    File: backend/news/models.py
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 12.09.2025
    Description: Set up of the database schema with one-to-many relationship and two related models:
    - News for storing article content like title and body
    - NewsImage for handling multiple image uploads linked to each news item via a ForeignKey
'''


from django.db import models


class News(models.Model):
    title = models.CharField(max_length=255, unique=True)
    publish_date = models.DateTimeField(auto_now_add=True)
    body = models.TextField()

    class Meta:
        ordering = ['-publish_date']
        verbose_name = 'Новость'
        verbose_name_plural = 'Новости'
    
    def __str__(self):
        return self.title


class NewsImage(models.Model):
    news = models.ForeignKey(News, related_name='images', on_delete=models.CASCADE)

    image = models.ImageField(upload_to='news_images/')

    def __str__(self):
        return f"Image for {self.news.title}"
    
    class Meta:
        verbose_name = "Изображение для новости"
        verbose_name_plural = "Изображения для новостей"