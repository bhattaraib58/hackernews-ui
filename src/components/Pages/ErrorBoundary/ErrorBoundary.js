import { Component } from 'react';

import appConfig from 'appConfig';

import styles from './ErrorBoundary.module.css';

/** Keep a rendering error from taking down the entire page. */
export default class ErrorBoundary extends Component {
  state = { error: null };

  /**
   * Store the render failure before React retries the component tree.
   * @param {Error} error - Exception from a descendant.
   * @returns {{error: Error}} State used to display the fallback.
   */
  static getDerivedStateFromError(error) {
    return { error };
  }

  /**
   * Show diagnostic details only during development.
   * @returns {React.ReactNode} The children or the fallback message.
   */
  render() {
    if (this.state.error) {
      return (
        <div className={styles.container}>
          <div className={styles.messageWrapper}>
            <h2 className={styles.header}>Something went wrong</h2>

            {appConfig.devMode ? (
              <p className={styles.subText}>Please refer below for further information</p>
            ) : (
              <p className={styles.subText}>
                Please refresh your page. If you are still encountering this error, please contact us at{' '}
                <a className={styles.email} href={`mailto:test@gmail.com`}>
                  test@gmail.com
                </a>
              </p>
            )}
          </div>

          {appConfig.devMode && <p className={styles.errors}> {this.state.error?.toString()} </p>}
        </div>
      );
    }

    return this.props.children;
  }
}
