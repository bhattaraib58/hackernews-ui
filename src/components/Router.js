import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router';

import ROUTES from 'constants/routes';

import Header from 'components/Common/Header';
import Footer from 'components/Common/Footer';

import PageView from 'components/Pages/PageView';
import PageNotFound from 'components/Pages/PageNotFound';
import StoryDiscussion from 'components/Pages/StoryDiscussion';

/** Reset scroll position after client-side navigation. */
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

/**
 * Top level application router.
 *
 * @returns {Component}
 */
const Router = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="body-container mt-10 mb-10">
        <Header />

        <Routes>
          <Route path={ROUTES.STORY_DISCUSSION} element={<StoryDiscussion />} />
          <Route path={ROUTES.STORY_TYPE_WITH_PAGE} element={<PageView />} />
          <Route path={ROUTES.STORY_TYPE} element={<PageView />} />
          <Route path={ROUTES.HOME} element={<PageView />} />

          <Route path="*" element={<PageNotFound />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default Router;
