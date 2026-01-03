/*
    File: frontend/src/pages/AddNewsPage.jsx
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 14.09.2025
    Description: A cotrolled React form component for news submission that features client-side validation
    for text and image files. It packages data into FormData and uses native fetch API for asynchronous POST requests.
*/


import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import '../App.css';


const AddNewsPage = () => {
    const navigate = useNavigate();
    const handleCancel = () => {
        navigate('/');
    }

    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [images, setImages] = useState([]);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        let validationErrors = { ...errors };

        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/JPG', 'image/JPEG'];
        const invalidFiles = files.filter(file => !allowedTypes.includes(file.type));

        if (invalidFiles.length > 0) {
            validationErrors.images = 'Пожалуйста, загружайте файлы формата .jpg или .jpeg.';
        } else {
            delete validationErrors.images;
        }

        setErrors(validationErrors);
        setImages(files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        const newErrors = {};

        if (!title.trim()) {
            newErrors.title = 'Заголовок не может быть пустым.';
        }
        if (!body.trim()) {
            newErrors.body = 'Тело новости не может быть пустым.';
        }
        if (errors.images) {
            newErrors.images = errors.images;
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        const formData = new FormData();
        formData.append('title', title)
        formData.append('body', body)
        images.forEach(image => {
            formData.append('images_upload', image)
        });

        console.log("FormData готов, отправка запроса через fetch")

        try {
            const response = await fetch('/api/news/create/', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error('Сервер ответил с ошибкой: ', response.status, errorData);
                throw new Error(`Сервер ответил с ошибкой: ${response.status}`);
            }

            console.log('Запрос успешно отправлен.')
            navigate('/');
        } catch (error) {
            console.error('Ошибка при создании:', error);
            setErrors({ form: 'Произошла ошибка на сервере. Попробуйте позже.' });
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <>
            <header className='app-header'>
                <h1>Опубликовать новость</h1>
                <Link to="/" className='add-news-button'>Назад к ленте новостей</Link>
            </header>

            <form onSubmit={handleSubmit} noValidate>
                <div className='form-group'>
                    <label htmlFor='title'>Заголовок новости*</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                
                <div className='form-group'>
                    <label htmlFor='body'>Тело новости (до 255 символов)*</label>
                    <textarea
                        id="body"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        rows="15"
                        required
                    ></textarea>
                </div>

                <div className='form-group'>
                    <label className="custom-file-upload" htmlFor='images'>
                        Добавьте изображения (.jpeg и .jpg)
                    </label>
                    <input
                        type="file"
                        id="images"
                        multiple
                        accept=".jpg, .JPG, .JPEG, .jpeg"
                        onChange={handleImageChange}
                    />
                    {images.length > 0 && (
                        <div className="file-list">
                            Выбрано файлов: {images.length}
                        </div>
                    )}
                    {errors.images && <p className='error-text'>{errors.images}</p>}
                </div>

                {errors.form && <p className='error-text'>{errors.form}</p>}

                <div className='form-actions'>
                    <button type='submit' className='submit-button' disabled={isSubmitting}>
                        {isSubmitting ? 'Публикация...' : 'Опубликовать'}
                    </button>
                    <button type='button' className='cancel-button' onClick={handleCancel}>
                        Отмена
                    </button>
                </div>
            </form>
        </>
    );
}

export default AddNewsPage;