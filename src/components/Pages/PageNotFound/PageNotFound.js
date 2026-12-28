import styles from './PageNotFound.module.css';

/**
 * Show a fallback for unmatched routes.
 * @returns {React.JSX.Element} The missing page message.
 */
function PageNotFound() {
  return <div className={styles.container}>404 Page Not Found</div>;
}

export default PageNotFound;
