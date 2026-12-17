import { lazy } from 'react'

const ArticleForm = lazy(() => import('../components/ArticleForm'))

function NewArticle() {
    return (
        <ArticleForm />
    )
}

export default NewArticle