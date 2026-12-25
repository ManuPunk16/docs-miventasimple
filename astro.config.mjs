// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
// https://astro.build/config
export default defineConfig({
	site: 'https://docs.miventasimple.com',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'VentaSimple Docs',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				},
			},
			logo: {
				src: './src/assets/logo.png',
			},
			customCss: ['./src/styles/global.css'],
			components: {
				Header: './src/components/Header.astro',
				MobileMenuToggle: './src/components/MobileMenuToggle.astro',
				MobileTableOfContents: './src/components/MobileTableOfContents.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				Sidebar: './src/components/Sidebar.astro',
			},
			head: [
				{ tag: 'meta', attrs: { name: 'google-site-verification', content: 'oB-Z2hnHZOGw4LaVA6sPzDU06jFlWJGDqYVa0cXsVhg' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.miventasimple.com/og-image.png' } },
				{
					tag: 'script',
					attrs: {
						async: true,
						src: 'https://www.googletagmanager.com/gtag/js?id=G-482E246E42',
					},
				},
				{
					tag: 'script',
					content: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-482E246E42');
`,
				},
				{
					tag: 'script',
					content: `
  if (typeof window !== 'undefined' && window.location.hostname === 'docs.miventasimple.com') {
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zr4632zvqv");
  }
`,
				},
			],
			sidebar: [
				{
					label: 'Primeros Pasos',
					collapsed: false,
					items: [
						{ label: 'Guía Rápida de Inicio', slug: 'primeros-pasos' },
						{ label: 'Perfil y Soberanía de Datos', slug: 'primeros-pasos/configuracion-cuenta-perfil' },
						{ label: 'Usuarios y Roles', slug: 'primeros-pasos/empleados-permisos' },
						{ label: 'Confianza, Seguridad y Portabilidad', slug: 'primeros-pasos/confianza-seguridad-y-portabilidad' },
						{ label: 'Novedades y Actualizaciones', slug: 'novedades' },
					],
				},
				{
					label: 'Compras y Proveedores',
					collapsed: false,
					items: [
						{ label: 'Cotizador de Pasillo y Bultos', slug: 'guias/cotizador-compras' },
						{ label: 'Registro de Compras y Stock', slug: 'guias/registrar-compras' },
					],
				},
				{
					label: 'El Mostrador (Caja y Ventas)',
					collapsed: false,
					items: [
						{ label: 'Cobro Rápido y Métodos de Pago', slug: 'punto-de-venta/como-vender-y-metodos-de-cobro' },
						{ label: 'Caja Chica y Cortes de Caja', slug: 'punto-de-venta/caja-chica-aperturas-cierres' },
						{ label: 'Control de Fiados y Abonos FIFO', slug: 'guias/el-mostrador/deudas-fiados' },
						{ label: 'Promociones y Descuentos', slug: 'punto-de-venta/promociones-descuentos' },
						{ label: 'Catálogo Público y Central de Pedidos', slug: 'guias/delivery-y-central-de-pedidos' },
					],
				},
				{
					label: 'Inventario y Catálogo',
					collapsed: true,
					items: [
						{ label: 'Alta de Productos y Precios', slug: 'inventario-y-productos/alta-productos-variantes' },
						{ label: 'Movimientos de Stock y Kardex', slug: 'inventario-y-productos/movimientos-stock-kardex' },
						{ label: 'Recetas e Insumos', slug: 'inventario-y-productos/recetas-insumos' },
						{ label: 'Traslados entre Sucursales', slug: 'inventario-y-productos/traslados-entre-sucursales' },
						{ label: 'Auditorías y Conteos de Inventario', slug: 'inventario-y-productos/cortes-auditorias-inventario' },
					],
				},
				{
					label: 'Facturación y Cuenta',
					collapsed: false,
					items: [
						{ label: 'Planes, Trial Pro y Suscripción', slug: 'facturacion-y-cuenta/suscripcion-planes' },
						{ label: 'Métodos de Pago y Facturación', slug: 'facturacion-y-cuenta/metodos-pago-facturacion' },
					],
				},
				{
					label: 'Giros Especializados',
					collapsed: false,
					items: [
						{ label: 'Abarrotes y Tiendas', slug: 'giros/abarrotes-y-retail' },
						{ label: 'Barberías y Salones', slug: 'giros/barberias-y-esteticas' },
						{ label: 'Gimnasios y Centros Fitness', slug: 'giros/gimnasios-y-fitness' },
						{ label: 'Talleres y Refaccionarias', slug: 'giros/talleres-y-refaccionarias' },
						{ label: 'Showroom y Colectivos', slug: 'giros/showroom-y-colectivos' },
					],
				},
				{
					label: 'Hardware y Periféricos',
					collapsed: true,
					items: [
						{ label: 'Impresoras Térmicas Bluetooth y USB', slug: 'hardware-y-perifericos/impresoras-tickets' },
						{ label: 'Lectores de Códigos y Básculas', slug: 'hardware-y-perifericos/lectores-codigo-barras' },
					],
				},
				{
					label: 'Reportes y Finanzas',
					collapsed: true,
					items: [
						{ label: 'Dashboard Financiero y Utilidades', slug: 'reportes-y-auditoria/dashboard-utilidades-metricas' },
						{ label: 'Exportación a Excel / CSV y JSON', slug: 'reportes-y-auditoria/exportacion-informacion-excel-csv' },
						{ label: 'Historial de Auditoría', slug: 'reportes-y-auditoria/historial-auditoria-personal' },
					],
				},
			],
		}),
		sitemap(),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});