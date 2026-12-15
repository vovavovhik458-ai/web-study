// Одна карточка поста
export default function PostItem({ post, onDelete, disabled }) {
    return (
        <li className="post">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button type="button" onClick={() => onDelete(post)} disabled={disabled}>
                Удалить
            </button>
        </li>
    );
}
