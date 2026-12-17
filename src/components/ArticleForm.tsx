import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import '../App.css'
import '../styles/Forms.css'
import type { Article } from '../pages/EditArticle'

interface Data {
    title: string
    description: string
    body: string
}

interface ArticleFormProps {
    article?: Article
}

function ArticleForm({ article }:ArticleFormProps) {
    const {register, handleSubmit, formState: {errors}, setError } = useForm<Data>({
        defaultValues: {
            title: article?.title ?? '',
            description: article?.description ?? '',
            body: article?.body ?? ''
        }
    })

    const navigate = useNavigate()

    const isEdit = Boolean(article)
    console.log(isEdit)

    const [tags, setTags] = useState<string[]>([])
    const [selectedTags, setSelectedTags] = useState<string[]>(article?.tagList ?? [])

    function toggleTag(tag: string) {
        setSelectedTags(selectedTags.includes(tag) ? selectedTags.filter((item) => item !== tag) : [...selectedTags, tag])
    }

    useEffect(() => {
            fetch('https://realworld.habsida.net/api/tags', {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json'
                }
            })
            .then((response) => {
                return response.json()
            })
            .then((data) => {
                setTags(data.tags)
            })
    }, [])

    function submitForm(data: Data) {
        const token = localStorage.getItem('token')

       if (token) {
        fetch(isEdit ? `https://realworld.habsida.net/api/articles/${article?.slug}` :
            'https://realworld.habsida.net/api/articles', {
            method: isEdit ? 'PUT' : 'POST',
            headers: {
                'Authorization': `Token ${token}`,
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                article: {
                    title: data.title,
                    description: data.description,
                    body: data.body,
                    tagList: selectedTags
                }
            })
        })
        .then((response) => {
            if (!response.ok) {
                throw new Error()
            }
            return response.json()
        })
        .then((data) => {
            if (data.errors) {
                setError('root', {
                    type: 'server',
                    message: 'Failed to save changes. Try again'
                })
            } else if (data.article) {
                navigate(`/articles/${data.article.slug}`)
            }
        })
        .catch(() => {
            setError('root', {
                type: 'server',
                message: 'Failed to save changes. Try again'
            })
        })
    }
    }
    

    return (
        <form onSubmit={handleSubmit(submitForm)} className="form-content">
            <label className="form-field">
                <input type="text" 
                placeholder="Title"
                {...register('title', {
                    required: 'Введите заголовок статьи'
                })} className="form-input"/>
                {errors.title && <p className="form-error">{errors.title.message}</p>}
            </label>

            <label className="form-field">
                <input type="text" 
                placeholder="Short description"
                {...register('description', {
                    required: 'Введите краткое описание статьи'
                })} className="form-input"/>
                {errors.description && <p className="form-error">{errors.description.message}</p>}
            </label>

            <label className="form-field">
                <textarea 
                 placeholder="Input your text"
                 {...register('body', {
                    required: 'Введите текст статьи'
                 })} className="form-textarea">

                </textarea>
                {errors.body && <p className="form-error">{errors.body.message}</p>}
            </label>

            <div className="article-tags">
                {tags.map((tag) => (
                    <span key={tag} className={selectedTags.includes(tag) ? 'selected-tag tag' : 'tag'}
                    onClick={() => toggleTag(tag)}>{tag}</span>
                ))}
            </div>

            {errors.root && <p className="form-error">{errors.root.message}</p>}

            <button type="submit" className="form-button">{isEdit ? 'Update Article' : 'Publish Article'}</button>
        </form>
    )
}

export default ArticleForm