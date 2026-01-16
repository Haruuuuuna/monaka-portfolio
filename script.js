// スクロールアニメーション
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// すべてのカードを監視
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    observer.observe(card);
  });

  // HUGコードのコピー機能（オプション）
  const codeElement = document.querySelector('.code');
  if (codeElement) {
    codeElement.style.cursor = 'pointer';
    codeElement.addEventListener('click', () => {
      const text = codeElement.textContent.trim();
      navigator.clipboard.writeText(text).then(() => {
        // 一時的にテキストを変更してフィードバック
        const originalText = codeElement.textContent;
        codeElement.textContent = 'コピーしました！';
        codeElement.style.color = '#4caf50';
        setTimeout(() => {
          codeElement.textContent = originalText;
          codeElement.style.color = '#ff6b9d';
        }, 1500);
      }).catch(err => {
        console.log('コピーに失敗しました:', err);
      });
    });
  }

  // 画像の遅延読み込み（パフォーマンス向上）
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    if (img.src && !img.complete) {
      img.addEventListener('load', () => {
        img.style.opacity = '0';
        setTimeout(() => {
          img.style.transition = 'opacity 0.5s ease';
          img.style.opacity = '1';
        }, 100);
      });
    }
  });
});

// スムーススクロール（必要に応じて）
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ナビゲーションヘッダーを確実に固定表示
document.addEventListener('DOMContentLoaded', () => {
  const heroHeader = document.querySelector('.hero-header');
  if (heroHeader) {
    heroHeader.style.position = 'fixed';
    heroHeader.style.top = '0';
    heroHeader.style.left = '0';
    heroHeader.style.right = '0';
    heroHeader.style.zIndex = '9999';
    heroHeader.style.display = 'flex';
    
    // スクロール時も常に表示されるように
    window.addEventListener('scroll', () => {
      heroHeader.style.position = 'fixed';
      heroHeader.style.top = '0';
    });
  }
});

