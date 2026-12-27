window.__ModuleLoader__.load({
  id: '@zio/timeline-dock-autofade',
  factory() {
    // 和宿主注入同一段 CSS；页面已经有宿主注入的样式时不重复添加。
    // !important 是必须的：时间线插件在 prefers-reduced-motion: reduce（Windows 关闭系统动画）
    // 时用 !important 把 .timeline-dock 内所有动画设成 none，不提高优先级我们的动画会被关掉。
    const css = [
      '@keyframes zio-timeline-dock-autofade {',
      '  0% { opacity: 1; max-height: 120px; }',
      '  70% { opacity: 0; max-height: 120px; }',
      '  100% { opacity: 0; max-height: 0; visibility: hidden; }',
      '}',
      '.timeline-dock:has(> .timeline-dock-bar[data-status="done"]) {',
      '  overflow: hidden !important;',
      '  animation: zio-timeline-dock-autofade 600ms ease 3000ms forwards !important;',
      '}',
    ].join('\n');
    return {
      apply(ctx) {
        ctx.effect(() => {
          if (document.querySelector('style[data-zio-timeline-dock-autofade]')) return () => {};
          const style = document.createElement('style');
          style.dataset.zioTimelineDockAutofade = '';
          style.textContent = css;
          document.head.appendChild(style);
          return () => { style.remove(); };
        }, 'zio-timeline-dock-autofade: stylesheet');
      },
    };
  },
});
