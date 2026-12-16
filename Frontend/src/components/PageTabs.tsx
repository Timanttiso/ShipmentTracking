import { NavLink } from 'react-router-dom';
import './styles/PageTabs.css';
import { useTranslation } from 'react-i18next';

const tabs = [
	{ label: 'PageTabs.Shipments', to: '/dashboard' },
	{ label: 'PageTabs.Ships', to: '/ships' },
	{ label: 'PageTabs.Destinations', to: '/destinations' },
] as const;

export default function PageTabs() {
	const { t } = useTranslation();

	return (
		<nav className='page-tabs' aria-label='Seurannan sivut'>
			{tabs.map((tab) => (
				<NavLink
					className={({ isActive }) => `page-tabs__link${isActive ? ' page-tabs__link--active' : ''}`}
					end
					key={tab.to}
					to={tab.to}
				>
					{t(tab.label)}
				</NavLink>
			))}
		</nav>
	);
}