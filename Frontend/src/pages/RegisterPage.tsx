import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchRegister } from '../services/auth';
import useAuth from '../contexts/useAuth';
import Icon from '../constants/Icons';
import './styles/LoginPage.css';
import LanguageSelector from '../components/LanguageSelector';
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
	const { t } = useTranslation();
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [visiblePasswordFields, setVisiblePasswordFields] = useState({ password: false, confirm: false });
	const [error, setError] = useState('');
	const [submitting, setSubmitting] = useState(false);

	const navigate = useNavigate();
	const { login } = useAuth();

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError('');

		if (password !== confirmPassword) {
			setError('Salasanat eivät täsmää!');
			return;
		}

		setSubmitting(true);

		try {
			await fetchRegister({ username, email, password });
			await login({ username, password });
			setUsername('');
			setEmail('');
			setPassword('');
			setConfirmPassword('');
		} catch (error: unknown) {
			const message = error instanceof Error ? error.message : 'Yhteysvirhe';

			setError(message);
			setSubmitting(false);
		}
	};

	return (
		<main className='login-page'>
			<div className='login-page-language'>
				<LanguageSelector/>
			</div>
			<div className='login-form-wrap'>
				<div className='login-form-heading'>
					<p className='welcome-text welcome-text--dark'>{t('LoginPage.Welcome')}</p>
					<h2>{t('RegisterPage.CreateNewUser')}</h2>
				</div>

				<form className='login-form' onSubmit={handleSubmit}>
					<label htmlFor='username'>{t('LoginPage.Username')}</label>
					<input
						id='username'
						className='login-input'
						name='username'
						type='text'
						placeholder={t('LoginPage.YourUsername')}
						autoComplete='username'
						value={username}
						required
						minLength={4}
						onChange={(e) => setUsername(e.target.value)}
					/>

					<label htmlFor='email'>{t('RegisterPage.Email')}</label>
					<input
						id='email'
						className='login-input'
						name='email'
						type='email'
						placeholder={t('RegisterPage.YourEmail')}
						autoComplete='email'
						value={email}
						required
						onChange={(e) => setEmail(e.target.value)}
					/>

					<label htmlFor='password'>{t('LoginPage.Password')}</label>
					<span className='login-password-input'>
						<input
							id='password'
							className='login-input'
							name='password'
							type={visiblePasswordFields.password ? 'text' : 'password'}
							placeholder={t('LoginPage.YourPassword')}
							value={password}
							required
							minLength={8}
							pattern='(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}'
							title={t('RegisterPage.PasswordPattern')}
							onChange={(e) => setPassword(e.target.value)}
						/>
						<button
							className='password-visibility-toggle'
							type='button'
							aria-label={visiblePasswordFields.password ? 'Piilota salasana' : 'Näytä salasana'}
							onClick={() =>
								setVisiblePasswordFields((visible) => ({ ...visible, password: !visible.password }))
							}
						>
							<Icon
								icon={visiblePasswordFields.password ? 'visibilityOff' : 'visibility'}
								size={20}
								color='#6b7782'
							/>
						</button>
					</span>

					<label htmlFor='confirm-password'>{t('RegisterPage.ConfirmPassword')}</label>
					<span className='login-password-input'>
						<input
							id='confirm-password'
							className='login-input'
							name='confirm-password'
							type={visiblePasswordFields.confirm ? 'text' : 'password'}
							placeholder={t('RegisterPage.RepeatPassword')}
							value={confirmPassword}
							required
							minLength={5}
							onChange={(e) => setConfirmPassword(e.target.value)}
						/>
						<button
							className='password-visibility-toggle'
							type='button'
							aria-label={visiblePasswordFields.confirm ? 'Piilota salasana' : 'Näytä salasana'}
							onClick={() =>
								setVisiblePasswordFields((visible) => ({ ...visible, confirm: !visible.confirm }))
							}
						>
							<Icon
								icon={visiblePasswordFields.confirm ? 'visibilityOff' : 'visibility'}
								size={20}
								color='#6b7782'
							/>
						</button>
					</span>

					{error && <p className='error-message'>{error}</p>}

					<button type='submit' className='login-button' disabled={submitting}>
						{submitting ? t('RegisterPage.CreatingNewUser') : t('RegisterPage.CreateUserAccount')}
						<span aria-hidden='true'>-&gt;</span>
					</button>
				</form>
				<p className='login-form-footer'>
					{t('RegisterPage.AlreadyHaveAnAccount')}{' '}
					<button type='button' className='login-text-button' onClick={() => navigate('/')}>
						{t('RegisterPage.Login')}
					</button>
				</p>
			</div>
		</main>
	);
}
