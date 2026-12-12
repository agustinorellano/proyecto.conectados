import type { Service } from '../data/services';

/** Same palette as the Conectado CMS / Flow logos: electric blue to violet, magenta glow bottom-left, cyan bottom-right. */
const BRAND_TILE =
  'radial-gradient(120% 90% at 88% 105%, rgba(22,190,240,0.75) 0%, transparent 55%), radial-gradient(90% 75% at 0% 105%, rgba(214,30,220,0.9) 0%, transparent 62%), linear-gradient(150deg, #1565FF 0%, #4A2BE8 60%, #6A1FDC 100%)';

/** Logo for a service: the product logo when there is one, otherwise an icon on the same branded tile. */
export function ServiceIcon({ item, size }: { item: Service; size: number }) {
  const Icon = item.icon;
  return item.logo ? (
    <img
      src={item.logo}
      alt=""
      width={size}
      height={size}
      className="rounded-[22%] flex-shrink-0"
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className="rounded-[22%] flex items-center justify-center flex-shrink-0 text-white"
      style={{
        width: size,
        height: size,
        background: BRAND_TILE,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)',
      }}
    >
      {Icon && <Icon size={size * 0.5} strokeWidth={2.1} />}
    </span>
  );
}