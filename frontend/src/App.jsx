import { Router as WouterRouter, Switch, Route } from "wouter";
import Header from "./component/header";
import SidebarMenu from "./component/SlideBarMenu";
import Sidebar from "./component/Sidebar";
import HomePage from "./pages/home";
import NewsArticleModal from "./pages/NewsArticleModal";
import AllCategories from "./pages/AllCategories";
import CategoryPage from "./pages/CategoryPage";
import LocalNewsDetails from "./pages/LocalNewsDetails";

function Layout({ children }) {
  return (
    <div className="h-screen flex flex-col bg-[#f4f6f9]">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4" style={{ marginLeft: '250px' }}>
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/article/:id">
          {(params) => (
            <Layout>
              <LocalNewsDetails />
            </Layout>
          )}
        </Route>
        <Route path="/article">
          <NewsArticleModal />
        </Route>
        <Route path="/local-news">
          <Layout>
            <LocalNewsDetails />
          </Layout>
        </Route>
        <Route path="/categories">
          <Layout>
            <AllCategories />
          </Layout>
        </Route>
        <Route path="/category/:slug">
          {(params) => (
            <Layout>
              <CategoryPage />
            </Layout>
          )}
        </Route>
        <Route path="/">
          <Layout>
            <HomePage />
          </Layout>
        </Route>
      </Switch>
    </WouterRouter>
  );
}

export default App;
