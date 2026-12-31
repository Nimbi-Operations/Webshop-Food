// Alles van de stijl Food dat de winkel gebruikt, in één apart bestand (laden via front/stijlen.js).
import { foodThemeCss, foodVorm } from './foodCss';
import { nieuweVorm } from './vorm';

export { FoodHeader, FoodFooter, FoodHeaderIcons } from './FoodChrome';
export { FoodProductGrid } from './FoodCards';
export { FoodProductView } from './FoodProduct';
export { FoodCategoryHead, renderFoodSection } from './FoodSections';
export const css = (scope, layout) => foodThemeCss(scope, layout, nieuweVorm(layout)) + (nieuweVorm(layout) ? foodVorm(scope) : '');
export { keuzeNaam } from './foodKit';
