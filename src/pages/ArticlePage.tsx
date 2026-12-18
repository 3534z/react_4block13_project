import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router";
import Markdown from "react-markdown";
import "../ArticlePage.css";
import { UserContext } from "../components/UserContext";

interface Article {
  slug: string;
  title: string;
  description: string;
  favoritesCount: number;
  favorited: boolean,
  author: {
    username: string;
  };
  createdAt: string;
  tagList: string[];
  body: string;
}

interface ArticleError {
  slug: string;
  message: string;
}

function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ArticleError | null>(null);
  const isLoading = !error && (loading || article?.slug !== slug);

  const login = useContext(UserContext)

  const isAuthor = login.isAuth && article?.author.username === login.username
  const [isModalOpen, setIsModalOpen] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {

    const token = localStorage.getItem('token')

    fetch(`https://realworld.habsida.net/api/articles/${slug}`, {
        method: 'GET',
        headers: token ? {
            'Authorization': `Token ${token}`
        } : {}
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error();
        }
        return response.json();
      })
      .then((data) => {
        setArticle(data.article);
        setError(null);
      })
      .catch((error) => {
        setError({
          slug: slug ?? "",
          message: String(error),
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  if (error && error.slug === slug) {
    return <div>{error.message}</div>;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (article === null) {
    return <div>Article not found</div>;
  }

  async function deleteArticle() {
    const token = localStorage.getItem('token')

    if (token) {
        try {
            const response =  await fetch(`https://realworld.habsida.net/api/articles/${slug}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Token ${token}`
            }
        })
        if (response.ok) {
            navigate('/')
        } else {
            throw new Error()
        }

        } catch (error) {
            console.log(error)
        }
    }
  }

  function toggleFavorite() {
    const token = localStorage.getItem('token')

    if (token && article) {
        fetch(`https://realworld.habsida.net/api/articles/${slug}/favorite`, {
        method: article.favorited ? 'DELETE' : 'POST',
        headers: {
            'Authorization': `Token ${token}`
        }
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error()
        }
        return response.json()
    })
    .then((data) => {
        setArticle(data.article)
    })
    .catch((error) => {
        console.log(error)
    })
    } else if (!token) {
        navigate('/sign-in')
    }
  }

  return (
    <div>
      <div className="article-banner">
        <h1 className="article-title">{article.title}</h1>
        <div className="article-personal-info">
          <div className="article-icon-img">
            <img src={`${import.meta.env.BASE_URL}img/Icon.svg`}/>
          </div>
          <div>
            <p className="article-author">{article.author.username}</p>
            <p className="article-date">
              {new Date(article.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          {isModalOpen && (
           <div className="modal-overlay">
             <div className="modal-content">
                <h1>Delete article?</h1>
                <p>Are you sure you want to delete this article</p>
                <div className="button-container">
                    <button onClick={() => setIsModalOpen(false)}
                        className="cancel">Cancel</button>
                    <button onClick={() => deleteArticle()}
                        className="delete">Delete</button>
                </div> 
             </div>
           </div>
          )}
        </div>
      </div>
      <div className="article-content">
        <div className="article-body">
          <Markdown>{article.body}</Markdown>
        </div>
        <p>
          {article.tagList.map((tag) => (
            <span key={tag} className="article-tag">
              {tag}
            </span>
          ))}
        </p>

        <div className="article-actions">
            <div className="article-personal-info">
          <div className="article-icon-img">
            <img src={`${import.meta.env.BASE_URL}img/Icon.svg`}/>
          </div>
          <div>
            <p className="article-author">{article.author.username}</p>
            <p className="article-date">
              {new Date(article.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          </div>
          
        {isAuthor ? 
                <div className="button-container-bottom">
                    <NavLink to={`/articles/${slug}/edit`} className='edit'>Edit</NavLink>
                    <button onClick={() => setIsModalOpen(true)} className="delete-bottom">Delete</button>
                </div> :
                <div>
                    <button onClick={() => toggleFavorite()} className="favorite-article">{article.favorited ? 'Unfavorite article' : 'Favorite article'}</button>
                </div>
            }
        </div>

      </div>
    </div>
  );
}

export default ArticlePage;
