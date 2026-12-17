import { useState } from 'react';
import PageTabs from '../components/PageTabs';
import useShips from '../contexts/useShips';
import type Ship from '../models/ship';
import ShipManagerPopup from '../components/ShipManagerPopup';
import './styles/ManagerPage.css';
import { useTranslation } from 'react-i18next';

export default function ShipsPage() {
	const { ships, shipFetchError } = useShips();
	const [isManagerOpen, setIsManagerOpen] = useState(false);
	const [shipToEdit, setShipToEdit] = useState<Ship | null>(null);
	const { t } = useTranslation();

	const openAddForm = () => {
		setShipToEdit(null);
		setIsManagerOpen(true);
	};

	const openEditForm = (ship: Ship) => {
		setShipToEdit(ship);
		setIsManagerOpen(true);
	};

	const closeManager = () => {
		setIsManagerOpen(false);
		setShipToEdit(null);
	};

	return (
		<main className='dashboard-page'>
			<div className='dashboard-main'>
				<PageTabs />
				<header className='dashboard-heading'>
					<h1>{t('ShipsPage.OwnShips')}</h1>
					<button className='add-shipment-button' onClick={openAddForm} type='button'>
						{t('ShipsPage.AddShip')}
					</button>
				</header>

				<section className='manager-list' aria-label='Laivat'>
					{shipFetchError && (
						<p className='error-message' role='alert'>
							{shipFetchError}
						</p>
					)}

					{ships.map((ship) => (
						<button
							className='manager-list__item'
							key={ship.id}
							onClick={() => openEditForm(ship)}
							type='button'
							aria-label={`Muokkaa laivaa ${ship.ship_nickname}`}
						>
							<div className='manager-list__details'>
								<h2>{ship.ship_nickname}</h2>
								<span className='manager-list__mmsi'>MMSI: {ship.mmsi}</span>
							</div>
							<span className='shipment-row__open' aria-hidden='true'>
								↗
							</span>
						</button>
					))}

					{!shipFetchError && ships.length === 0 && (
						<p className='manager-list__empty'>
							{t('ShipsPage.NoShips')}
						</p>
					)}
				</section>
			</div>

			{isManagerOpen && (
				<ShipManagerPopup
					onClose={closeManager}
					initialTab={shipToEdit ? 'Muokkaa' : 'Lisää'}
					initialShipToEdit={shipToEdit}
				/>
			)}
		</main>
	);
}
