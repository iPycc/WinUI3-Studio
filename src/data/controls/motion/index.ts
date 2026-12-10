import Composition from './Composition.json' with { type: 'json' };
import ConnectedAnimation from './ConnectedAnimation.json' with { type: 'json' };
import EasingFunction from './EasingFunction.json' with { type: 'json' };
import ImplicitTransition from './ImplicitTransition.json' with { type: 'json' };
import PageTransition from './PageTransition.json' with { type: 'json' };
import ParallaxView from './ParallaxView.json' with { type: 'json' };
import ThemeTransition from './ThemeTransition.json' with { type: 'json' };
import XamlCompInterop from './XamlCompInterop.json' with { type: 'json' };

export default {
  id: 'Motion',
  title: 'Motion',
  zhTitle: '动效过渡',
  glyph: 'E945',
  items: [
    XamlCompInterop,
    Composition,
    ConnectedAnimation,
    EasingFunction,
    ImplicitTransition,
    PageTransition,
    ThemeTransition,
    ParallaxView,
  ],
};
