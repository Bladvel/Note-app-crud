import "./CategoryTags.css";


export default function CategoryTags({ categories, onRemove }) {
    if (!categories?.length) return null;

    return (
        <div className="category-tags-container">
            {categories.map((cat) => (
                <span key={cat.id} className="category-tag">
                    {cat.name}
                    {onRemove && (
                        <button
                            onClick={() => onRemove(cat.id)}
                            className="remove-category-button"
                            title="Remove category"
                        >
                            ×
                        </button>
                    )}
                </span>
            ))}
        </div>
    );
}
