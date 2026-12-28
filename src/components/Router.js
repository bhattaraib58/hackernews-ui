import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router';

import ROUTES from 'constants/routes';

import Header from 'components/Common/Header';
import Footer from 'components/Common/Footer';

import StoryFeed from 'components/Pages/StoryFeed';
import PageNotFound from 'components/Pages/PageNotFound';
import StoryDiscussion from 'components/Pages/StoryDiscussion';

/**
 * Reset scroll position after client-side navigation.
 * @returns {null} No visible content.
 */
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

/**
 * Match feed and discussion URLs inside the shared page layout.
 *
 * @returns {React.JSX.Element} The active page with navigation and footer.
 */
const Router = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="body-container mt-10 mb-10">
        <Header />

        <Routes>
          <Route path={ROUTES.STORY_DISCUSSION} element={<StoryDiscussion />} />
          <Route path={ROUTES.STORY_TYPE_WITH_PAGE} element={<StoryFeed />} />
          <Route path={ROUTES.STORY_TYPE} element={<StoryFeed />} />
          <Route path={ROUTES.HOME} element={<StoryFeed />} />

          <Route path="*" element={<PageNotFound />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default Router;
