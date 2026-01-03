'''
    File: backend/news/management/commands/load_news.py
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 12.09.2025
    Description: A pipeline to upload some prepaired news into db
'''


import os
import csv
from pathlib import Path
import openpyxl
from django.core.management.base import BaseCommand, CommandError
from django.core.files import File
from news.models import News, NewsImage


class Command(BaseCommand):
    help = 'Загружает новости из указанной папки. Каждая новость в отдельной папке, ' \
    'содержащей XLSX-файл с заголовком и телом новости, а также папка может содержать фотографии.'

    def add_arguments(self, parser):
        parser.add_argument('source_dir', type=str, help='Путь к корневой папке с новостями')

    def handle(self, *args, **options):
        source_dir = Path(options['source_dir'])

        if not source_dir.is_dir():
            raise CommandError(f"Директория не найдена: {source_dir}")
        
        self.stdout.write(self.style.SUCCESS(f"Начало сканирования директории {source_dir}"))

        created_count = 0

        for news_folder in source_dir.iterdir():
            self.stdout.write(self.style.SUCCESS(f"True"))
            if not news_folder.is_dir():
                continue

            self.stdout.write(f"Обработка папки: {news_folder.name}")

            excel_files = list(news_folder.glob('*.xlsx'))
            if not excel_files:
                self.stderr.write(self.style.WARNING(f"Папка {news_folder.name} не содержит xlsx-файл"))
                continue

            excel_path = excel_files[0]
            try:
                workbook = openpyxl.load_workbook(excel_path)
                sheet = workbook.active
                if sheet.max_row < 2:
                    self.stderr.write(self.style.WARNING(f"Некорректный формат ввода новостей."))
                    continue

                title = sheet['A1'].value.strip()
                body = sheet['A2'].value.strip()
            except Exception as e:
                self.stderr.write(self.style.ERROR(f"Ошибка чтения файла {excel_path.name}: {e}"))
                continue

            all_found_images = []
            image_extensions = ['.jpeg', ',webp', 'jpg', '.svg', '.png', '.gif']
            for ext in image_extensions:
                all_found_images.extend(news_folder.glob(f'*{ext.lower()}'))
                all_found_images.extend(news_folder.glob(f"{ext.upper()}"))
            
            try:
                news_item = News.objects.create(title=title, body=body)
                self.stdout.write(self.style.SUCCESS(f"Новость добавлена"))
                if all_found_images:
                    for image_path in all_found_images:
                        with image_path.open('rb') as img_f:
                            NewsImage.objects.create(
                                news=news_item,
                                image=File(img_f, name=image_path.name)
                            )
                created_count += 1
            
            except Exception as e:
                self.stderr.write(self.style.ERROR(f"Не удалось создать новость: {e}"))

                if 'news_item' in locals() and news_item.pk:
                    news_item.delete()

        self.stdout.write(self.style.SUCCESS(f"Создано {created_count} новостей"))