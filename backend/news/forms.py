from django import forms
from .models import News

from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator

# class NewsForm(forms.ModelForm):
#     class Meta:
#         model = News
#         fields = ['title', 'body']

class NewsForm(forms.ModelForm):
    image = forms.ImageField(
        required=False,
        validators=[FileExtensionValidator(allowed_extensions=['jpg', 'jpeg'])],
        help_text='Загрузите изображение (jpg, jpeg)'
    )

    class Meta:
        model = News
        fields = ['title', 'body', 'image']
    
    def clean_image(self):
        image = self.cleaned_data.get('image')
        if image:
            if not getattr(image, 'content_type', '').startswith('image/'):
                raise ValidationError('Ошибка. Допустимы только изображения в форматах .jpg, .jpeg.')
            if image.size > 20 * 1024 * 1024:
                raise ValidationError('Размер файла не должен превышать 20 МБ')
            return image