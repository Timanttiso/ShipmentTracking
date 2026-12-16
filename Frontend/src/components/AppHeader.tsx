import { NavLink } from 'react-router-dom';
import ProfileButton from './ProfileButton';
import './styles/AppHeader.css';
import LanguageSelector from './LanguageSelector';
import { useTranslation } from 'react-i18next';

export default function AppHeader() {
	const { t } = useTranslation();
	return (
		<header className='app-header'>
			<div className='app-header__inner'>
				<NavLink aria-label='Shipment Tracking - dashboard' className='app-header__brand' to='/dashboard'>
					{t('AppHeader.HeaderTitle')}
				</NavLink>

				<div className='app-header__profile'>
					<LanguageSelector/>
					<ProfileButton />
				</div>
			</div>
		</header>
	);
}
