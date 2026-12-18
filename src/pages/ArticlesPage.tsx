import { useEffect, useState } from "react";
import "../App.css";
import { Link, useNavigate } from "react-router";

interface Article {
  slug: string;
  title: string;
  description: string;
  favoritesCount: number;
  favorited: boolean
  author: {
    username: string;
  };
  createdAt: string;
  tagList: string[];
}

function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState<number>(0);

  const navigate = useNavigate()

  const limit = 20;
  const offset = (page - 1) * limit;
  const totalPages = Math.ceil(count / limit);

  useEffect(() => {

    const token = localStorage.getItem('token')

    fetch(`https://realworld.habsida.net/api/articles?limit=${limit}&offset=${offset}`, {
        method: 'GET',
        headers: token ? {
            'Authorization': `Token ${token}`
        } : {}
    })
      .then((response) => {
        return response.json()
      })
      .then((data) => {
        setArticles(data.articles);
        setCount(data.articlesCount);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        setError(String(error));
      });
  }, [offset]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const pages = [];

  for (let n = page; n <= Math.min(page + 6, totalPages); n++) {
    pages.push(n);
  }

  function toggleFavorite(slug: string, favorited: boolean) {
    const token = localStorage.getItem('token')

    if (token) {
        fetch(`https://realworld.habsida.net/api/articles/${slug}/favorite`,{
            method: favorited ? 'DELETE' : 'POST',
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
            const updatedArticles = articles.map((article) => {
                return article.slug === slug ? data.article : article
             })

             setArticles(updatedArticles)
         })
        .catch((error) => {
            console.log(error)
        })
    } else {
        navigate('/sign-in')
    }
  }

  return (
    <div>
      <div className="banner">
        <p className="h1">Realworld Blog</p>
        <p className="h1-under">A place to share your knowledge.</p>
      </div>
      <div className="body">
        <div className="popular-tags">
          <h2>Popular tags</h2>
          <div className="tags">
            <span>one</span>
            <span>something</span>
            <span>chinese</span>
            <span>english</span>
            <span>french</span>
          </div>
        </div>
        {articles.map((article) => (
          <div key={article.slug} className="card">
            <div className="top_info">
              <div className="personal-info">
                <div className="icon-img">
                  <img src={`${import.meta.env.BASE_URL}img/Icon.svg`} />
                </div>
                <div>
                  <p className="author">{article.author.username}</p>
                  <p className="date">
                    {new Date(article.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className={article.favorited ? "liked count_info" : "count_info"} onClick={() => toggleFavorite(article.slug, article.favorited)}>
                <img src={`${import.meta.env.BASE_URL}img/Like.svg`} />
                <p className={article.favorited ? 'count liked-count' : 'count'}>{article.favoritesCount}</p>
              </div>
            </div>
            <Link className="title" to={`/articles/${article.slug}`}>
              {article.title}
            </Link>
            <p className="description">{article.description}</p>
            <p>
              {article.tagList.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={() => setPage((prev) => (prev > 1 ? prev - 1 : prev))}
        disabled={page === 1}
        className="button"
      >
        Previous
      </button>
      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          onClick={() => setPage(pageNumber)}
          className={`page-button ${pageNumber === page ? "active" : ""}`}
        >
          {pageNumber}
        </button>
      ))}
      <button
        onClick={() => setPage((prev) => (prev < totalPages ? prev + 1 : prev))}
        disabled={page === totalPages}
        className="button"
      >
        Next
      </button>
    </div>
  );
}

export default ArticlesPage;
