'''
    File: backend/news/apps.py
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 12.09.2025
    Description: A standard Django AppConfig class for the 'news' application,
    configuring the default primary key type tp BigAutoField.
'''


from django.apps import AppConfig


class NewsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'news'
