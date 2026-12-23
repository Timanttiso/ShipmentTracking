import type { JSX, Dispatch, SetStateAction } from 'react';
import { useState, useEffect } from 'react';
import type Shipment from '../models/shipment';
import { shipmentStatusLabels } from '../models/shipment';
import LocationDisplay from './LocationDisplay';
import ShipmentManagerPopup from './ShipmentManagerPopup';
import Icon from '../constants/Icons';
import { deleteShipment } from '../services/api';
import './styles/ShipmentInfoPopup.css';
import { useTranslation } from 'react-i18next';

interface shipmentInfoPopupProps {
	setActiveMap: Dispatch<SetStateAction<Shipment | null>>;
	activeMap: Shipment;
	formatDateTime: (value: string | null, fallback: string) => string;
	setSuccessMessage: Dispatch<SetStateAction<string>>;
	populateShipments: () => Promise<void>;

	shipments: Shipment[];
	onAdd: () => void;
}

export default function ShipmentInfoPopup({
	setActiveMap,
	activeMap,
	formatDateTime,
	setSuccessMessage,
	populateShipments,
	shipments,
	onAdd,
}: shipmentInfoPopupProps): JSX.Element {
	const { t } = useTranslation();
	const [error, setError] = useState('');
	const [deleting, setDeleting] = useState(false);
	const [isEditing, setIsEditing] = useState(false);

	useEffect(() => {
		if (!activeMap) return;

		const previousDocumentOverflow = document.documentElement.style.overflow;
		const closeOnEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setActiveMap(null);
		};

		document.documentElement.style.overflow = 'hidden';
		window.addEventListener('keydown', closeOnEscape);

		return () => {
			document.documentElement.style.overflow = previousDocumentOverflow;
			window.removeEventListener('keydown', closeOnEscape);
		};
	}, [activeMap, setActiveMap]);

	const handleDelete = async () => {
		if (!activeMap) {
			setError('Valitse lähetys, jonka haluat poistaa.');
		}

		setError('');
		setSuccessMessage('');

		if (!window.confirm(`${t('ShipmentInfoPopup.ConfirmDelete')} '${activeMap?.shipment_name}'?`)) return;

		setDeleting(true);

		try {
			await deleteShipment(activeMap.id);
			await populateShipments();
			setActiveMap(null);
			setSuccessMessage(t('ShipmentInfoPopup.ShipmentDeleted'));
		} catch (error: unknown) {
			const message = error instanceof Error ? error.message : 'Yhteysvirhe';

			setError(message);
		} finally {
			setDeleting(false);
		}
	};

	const handleShipmentAdd = () => {
		setIsEditing(false);
		onAdd();
	};

	const handleShipmentUpdate = async (newShipment: Shipment) => {
		setIsEditing(false);
		await populateShipments();
		setActiveMap(newShipment);
		setSuccessMessage(t('ShipmentInfoPopup.ShipmentUpdated'));
	};

	if (isEditing) {
		return (
			<ShipmentManagerPopup
				shipments={shipments}
				onClose={() => setIsEditing(false)}
				onAdd={handleShipmentAdd}
				onUpdate={handleShipmentUpdate}
				initialTab='Muokkaa'
				initialShipmentToEdit={activeMap}
			/>
		)
	} else {
		return (
			<div
				className='popup-backdrop popup-backdrop--map'
				onClick={(e) => {
					if (e.target === e.currentTarget) setActiveMap(null);
				}}
				role='presentation'
			>
				<section
					className='popup-dialog map-dialog'
					role='dialog'
					aria-modal='true'
					aria-labelledby='map-dialog-title'
				>
					<header className='popup-dialog__header'>
						<div>
							<h2 id='map-dialog-title'>{activeMap.shipment_name}</h2>
						</div>
						<button
							className='popup-dialog__close'
							onClick={() => setActiveMap(null)}
							type='button'
							aria-label='Sulje kartta'
							autoFocus
						>
							×
						</button>
					</header>
					<dl className='map-dialog__details'>
						<div>
							<dt>{t('ShipmentManagerPopup.Eta')}</dt>
							<dd>{formatDateTime(activeMap.eta, 'Ei arvioitua saapumisaikaa')}</dd>
						</div>
						<div>
							<dt>{t('Dashboard.UpdatedAt')}</dt>
							<dd>{formatDateTime(activeMap.ship_updated_at, 'Ei päivitystietoa')}</dd>
						</div>
						<div>
							<dt>{t('Dashboard.Destination')}</dt>
							<dd>{activeMap.destination_name}</dd>
						</div>
						<div>
							<dt>MMSI</dt>
							<dd>{activeMap.mmsi}</dd>
						</div>
						<div>
							<dt>{t('ShipmentInfoPopup.Status')}</dt>
							<dd>
								<span
									className={`status-badge status-badge--${shipmentStatusLabels[activeMap.status] === 'Matkalla' ? 'in-transit' : shipmentStatusLabels[activeMap.status] === 'Saapunut' ? 'arrived' : 'delayed'}`}
								>
									<span className='status-badge__dot' aria-hidden='true'></span>
									{t(`Dashboard.Status.${shipmentStatusLabels[activeMap.status]}`)}
								</span>
							</dd>
						</div>
						<div>
							<dt>{t('ShipmentInfoPopup.DistanceToDestination')}</dt>
							<dd>{activeMap.distance_km} km</dd>
						</div>
					</dl>
					{activeMap.lat !== null && activeMap.lon !== null ? (
						<LocationDisplay
							destinationCoordinates={{ lat: activeMap.destination_lat, lng: activeMap.destination_lon }}
							shipCoordinates={{ lat: activeMap.lat, lng: activeMap.lon }}
						/>
					) : (
						<div className='map-empty-state' role='status'>
							<div className='map-empty-state__icon' aria-hidden='true'>
								<Icon icon='location' size={30} viewbox='0 0 24 24' color='none' stroke='#527c67' />
							</div>
							<div className='map-empty-state__copy'>
								<h3>{t('ShipmentInfoPopup.LocationNotAvailableTitle')}</h3>
								<p>{t('ShipmentInfoPopup.LocationNotAvailableText')}</p>
							</div>
							<span className='map-empty-state__status'>
								<span aria-hidden='true'></span>
								{t('ShipmentInfoPopup.WaitingOnLocationInfo')}
							</span>
						</div>
					)}

					{error && <p className='error-message'>{error}</p>}

					<footer className='popup-form__actions manager-popup__actions'>
						<div className='manager-popup-secondary-actions'>
							<button
								type='button'
								className='delete-button'
								onClick={handleDelete}
								disabled={activeMap === null}
							>
								{deleting ? t('ShipmentInfoPopup.Deleting') : t('ShipmentInfoPopup.Delete')}
							</button>

							<button
								className='shipment-info__edit-button'
								type='button'
								disabled={activeMap === null}
								onClick={() => setIsEditing(true)}
							>
								<Icon
									icon='edit'
									size={16}
									color='none'
									viewbox='0 0 24 24'
									className='shipment-info__edit-icon'
								/>
								{t('ShipmentInfoPopup.Edit')}
							</button>
						</div>
					</footer>
				</section>
			</div>
		);
	}
}
