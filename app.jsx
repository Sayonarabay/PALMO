// ===== App shell + router =====
function App() {
  const [route] = useHashRoute();

  let Page = null;
  if (route.name === "home") Page = <HomePage />;
  else if (route.name === "work") Page = <WorkPage />;
  else if (route.name === "project") Page = <ProjectPage slug={route.params.slug} />;
  else if (route.name === "about") Page = <AboutPage />;
  else if (route.name === "contact") Page = <ContactPage />;

  return (
    <div className="shell">
      <Nav route={route} />
      <main key={route.name + (route.params.slug || "")}>{Page}</main>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
