import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../store";
import {
  selectProducts,
  selectCategories,
  selectSelectedCategories,
  selectProductsLoading,
  selectProductsError,
} from "../store/selectors/productsSelectors";
import {
  fetchCategories,
  fetchProducts,
  setSelectedCategories,
  toggleCategory,
} from "../store/slices/productsSlice";
import "../styles/HomePage.css";

const HomePage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const selectedCategories = useSelector(selectSelectedCategories);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);

  const parseQueryParams = (search: string): string[] => {
    if (!search) return [];
    const searchParams = new URLSearchParams(search.substring(1));
    const categoriesParam = searchParams.get("categories");
    if (categoriesParam) {
      return categoriesParam.split(",").filter((c) => c);
    }
    return [];
  };

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const params = parseQueryParams(location.search);
    dispatch(setSelectedCategories(params));
  }, [location.search, dispatch]);

  useEffect(() => {
    if (selectedCategories.length >= 0) {
      dispatch(fetchProducts(selectedCategories));
    }
  }, [selectedCategories, dispatch]);

  const handleCategoryToggle = (category: string) => {
    dispatch(toggleCategory(category));
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];

    const params = new URLSearchParams();
    if (newCategories.length > 0) {
      params.set("categories", newCategories.join(","));
    }
    const queryString = params.toString();
    navigate(queryString ? `/?${queryString}` : "/");
  };

  return (
    <div className="home-page">
      <h1 className="home-page-title">Products</h1>

      <div className="filters-section">
        <h2 className="filters-title">Filter by Category</h2>
        <div className="filters-container">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryToggle(category)}
              className={
                selectedCategories.includes(category)
                  ? "filter-button filter-button-active"
                  : "filter-button filter-button-inactive"
              }
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="loading-message">Loading products...</div>}

      {error && <div className="error-message">{error}</div>}

      {!loading && !error && (
        <>
          <div className="products-count">
            Showing {products.length} product(s)
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}/details`}
                className="product-link"
              >
                <div className="product-card">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;
