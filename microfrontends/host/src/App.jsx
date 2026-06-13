import React, { Suspense, lazy } from 'react';

const Header = lazy(() => import('headerApp/Header'));
const Footer = lazy(() => import('footerApp/Footer'));

export default function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading header...</div>}>
        <Header />
      </Suspense>
      <main>
        <p>Main host application content</p>
      </main>
      <Suspense fallback={<div>Loading footer...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
