import { useParams } from "react-router-dom";
import ArticleService from "../service/article";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"; 
import {
  getArticleDetailSuccess,
  getArticleDetailFailure,
  getArticleDetailStart,
} from "../slice/article";
import moment from "moment";
import { Loader } from "../ui";

function ArticleDetail() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const {articleDetail, isLoading} = useSelector((state) => state.article)

  useEffect(() => {
    const getArticleDetail = async () => {
      dispatch(getArticleDetailStart());
      try {
        const response = await ArticleService.getArticleDetail(slug);

        dispatch(getArticleDetailSuccess(response.article));
        // console.log(response);
      } catch (error) {
        dispatch(getArticleDetailFailure());
      }
    };
    getArticleDetail();
  }, [slug]);
  return isLoading ? (<Loader />) : (articleDetail !== null) && (
    <div className="p-5 mb-4 rounded-3">

      <div className="container-fluid py-5">
        <h1 className="display-5 fw-bold">{articleDetail?.title}</h1>
        <p className="col-md-8 fs-4">{articleDetail?.description}</p>
        <p className="text-muted"><span className="fw-bold">Created At </span>{articleDetail?.createdAt && moment(articleDetail.createdAt).format("DD MMM YYYY")}</p>
        <div className="col-lm-6">
            <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                <div className="col p-4 d-flex flex-column position-static">
                    <strong className="d-inline-block mb-2 text-primary text-uppercase">{articleDetail.author.username}</strong>
                    <p className="card-text mb-auto">{articleDetail.author.bio}</p>
                </div>
                <div className="col-auto d-none d-lg-block">
                    <svg className="bd-placeholder-img"
                     width="200" 
                     height='100%'
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Placeholder: Thumbnail"
                    preserveAspectRatio="xMidYMid slice"
                        focusable="false"
                    >
                        <title>Placeholder</title>
                        <rect width="100%" height="100%" fill="#55595c"></rect>
                        <text x="50%" y="50%" fill="#eceeef" dy=".3em">Thumbnail</text></svg>
                </div>
            </div>
        </div>
        <div>{articleDetail?.body}</div>
      </div>
    </div>
  );
}

export default ArticleDetail;
