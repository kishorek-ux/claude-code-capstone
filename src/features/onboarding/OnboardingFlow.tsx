import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { StatusPanel } from '../../components/StatusPanel';
import heroImage from '../../resources/Vibrant Indian Street Food Spread.png';
import { SAMPLE_CITIES, sessionStore } from '../../state/sessionStore';
import type {
  DemoProfile,
  RecoveryNotice,
  SampleCity,
} from '../../state/sessionStore';
import type { AppStateOwner } from '../../state/appStateOwner';
import { DiscoveryScreen } from '../discovery/DiscoveryScreen';

type OnboardingFlowProps = {
  owner: AppStateOwner;
};

type OnboardingStage = 'welcome' | 'signin' | 'signup' | 'location' | 'complete';
type EntryPath = 'signin' | 'signup';

function isSampleCity(value: string): value is SampleCity {
  return SAMPLE_CITIES.some((city) => city === value);
}

function getPersistenceMessage(notice: RecoveryNotice | null): string | null {
  switch (notice) {
    case 'storage-unavailable':
      return 'Session storage is unavailable. Your demo profile will stay only while this page remains open.';
    case 'malformed':
    case 'incompatible-version':
      return 'A saved demo profile could not be read, so this demo starts fresh.';
    case 'missing':
    case 'invalid-write':
    case null:
      return null;
  }
}

function getInitialState(owner: AppStateOwner) {
  const result = sessionStore.read('profile');
  const profile = owner.getState().profile;

  return {
    profile,
    stage: profile ? ('complete' as const) : ('welcome' as const),
    displayName: profile?.displayName ?? '',
    selectedCity: profile?.selectedCity ?? ('' as const),
    persistenceMessage: getPersistenceMessage(result.notice),
  };
}

export function OnboardingFlow({ owner }: OnboardingFlowProps) {
  const [initialState] = useState(() => getInitialState(owner));
  const [stage, setStage] = useState<OnboardingStage>(initialState.stage);
  const [, setOwnerRevision] = useState(0);
  const [displayName, setDisplayName] = useState(initialState.displayName);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [entryPath, setEntryPath] = useState<EntryPath>('signin');
  const [selectedCity, setSelectedCity] = useState<SampleCity | ''>(
    initialState.selectedCity,
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [persistenceMessage, setPersistenceMessage] = useState<string | null>(
    initialState.persistenceMessage,
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStage = useRef(stage);
  const canonicalState = owner.getState();
  const profile = canonicalState.profile;
  const catalog = canonicalState.catalog;

  useEffect(() => {
    if (previousStage.current !== stage) {
      previousStage.current = stage;
      headingRef.current?.focus();
    }
  }, [stage]);

  useEffect(
    () => owner.subscribe(() => setOwnerRevision((revision) => revision + 1)),
    [owner],
  );

  if (!catalog) {
    return (
      <StatusPanel
        kind="error"
        title="Sample locations are unavailable"
        message={`The local sample catalog could not be validated at ${canonicalState.catalogError?.path ?? 'unknown path'}.`}
      />
    );
  }

  function handleSignInSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = displayName.trim();
    if (!trimmedName) {
      setFormError('Enter a username to continue.');
      return;
    }
    if (!password) {
      setFormError('Enter a password to continue.');
      return;
    }

    setDisplayName(trimmedName);
    setPassword('');
    setFormError(null);
    setStage('location');
  }

  function handleSignUpSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = displayName.trim();
    if (!trimmedName) {
      setFormError('Enter a name to continue.');
      return;
    }
    if (!email) {
      setFormError('Enter an email to continue.');
      return;
    }
    if (!password) {
      setFormError('Enter a password to continue.');
      return;
    }

    setDisplayName(trimmedName);
    setEmail('');
    setPassword('');
    setFormError(null);
    setStage('location');
  }

  function handleLocationSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!displayName.trim() || !isSampleCity(selectedCity)) {
      setFormError('Choose one of the sample locations to continue.');
      return;
    }

    const nextProfile: DemoProfile = {
      displayName: displayName.trim(),
      selectedCity,
    };
    const result = owner.setProfile(nextProfile);
    if (!result.accepted) {
      setFormError(result.message ?? 'Your demo profile could not be saved. Please try again.');
      return;
    }

    setPersistenceMessage(
      result.persistence.profile === 'memory-only'
        ? getPersistenceMessage('storage-unavailable')
        : null,
    );
    setFormError(null);
    setStage('complete');
  }

  return (
    <div className="onboarding-content">
      {stage === 'complete' && profile ? (
        <DiscoveryScreen owner={owner} />
      ) : (
        <section
          id="overview"
          className="intro-panel onboarding-panel"
          aria-labelledby="page-title"
        >
          {stage === 'welcome' ? (
            <>
              <div className="onboarding-copy">
                <p className="eyebrow">MealMap · food-delivery simulation</p>
                <h1 id="page-title" ref={headingRef} tabIndex={-1}>
                  Welcome to MealMap
                </h1>
                <p className="intro-copy">
                  Explore a local demo with fictional restaurants and menu items.
                </p>
                <div className="button-row">
                  <button
                    className="button-primary"
                    type="button"
                    onClick={() => { setEntryPath('signin'); setStage('signin'); }}
                  >
                    Sign in
                  </button>
                  <button
                    className="button-secondary"
                    type="button"
                    onClick={() => { setEntryPath('signup'); setStage('signup'); }}
                  >
                    Sign up
                  </button>
                </div>
              </div>
              <img className="hero-image" src={heroImage} alt="" aria-hidden="true" />
            </>
          ) : null}

          {stage === 'signin' ? (
            <div className="onboarding-form-panel">
              <p className="eyebrow">MealMap · sign in</p>
              <h1 id="page-title" ref={headingRef} tabIndex={-1}>
                Sign in to MealMap
              </h1>
              <p className="intro-copy signin-notice" role="status">
                This is a demo simulation — no real account is created.
              </p>
              <form noValidate onSubmit={handleSignInSubmit}>
                <label className="field-label" htmlFor="signin-username">
                  Username
                </label>
                <input
                  id="signin-username"
                  className="text-input"
                  type="text"
                  name="signin-username"
                  autoComplete="off"
                  required
                  value={displayName}
                  aria-invalid={formError ? true : undefined}
                  aria-describedby={formError ? 'signin-error' : undefined}
                  onChange={(event) => setDisplayName(event.currentTarget.value)}
                />
                <label className="field-label" htmlFor="signin-password">
                  Password
                </label>
                <input
                  id="signin-password"
                  className="text-input"
                  type="password"
                  name="signin-password"
                  autoComplete="off"
                  required
                  value={password}
                  aria-invalid={formError ? true : undefined}
                  aria-describedby={formError ? 'signin-error' : undefined}
                  onChange={(event) => setPassword(event.currentTarget.value)}
                />
                {formError ? (
                  <p className="field-error" id="signin-error" role="alert">
                    {formError}
                  </p>
                ) : null}
                <div className="button-row">
                  <button
                    className="button-secondary"
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setEmail('');
                      setPassword('');
                      setStage('welcome');
                    }}
                  >
                    Back
                  </button>
                  <button className="button-primary" type="submit">
                    Sign in
                  </button>
                </div>
              </form>
            </div>
          ) : null}

          {stage === 'signup' ? (
            <div className="onboarding-form-panel">
              <p className="eyebrow">MealMap · sign up</p>
              <h1 id="page-title" ref={headingRef} tabIndex={-1}>
                Create a MealMap account
              </h1>
              <p className="intro-copy signin-notice" role="status">
                This is a demo simulation — no real account is created.
              </p>
              <form noValidate onSubmit={handleSignUpSubmit}>
                <label className="field-label" htmlFor="signup-name">
                  Name
                </label>
                <input
                  id="signup-name"
                  className="text-input"
                  type="text"
                  name="signup-name"
                  autoComplete="off"
                  required
                  value={displayName}
                  aria-invalid={formError ? true : undefined}
                  aria-describedby={formError ? 'signup-error' : undefined}
                  onChange={(event) => setDisplayName(event.currentTarget.value)}
                />
                <label className="field-label" htmlFor="signup-email">
                  Email
                </label>
                <input
                  id="signup-email"
                  className="text-input"
                  type="email"
                  name="signup-email"
                  autoComplete="off"
                  required
                  value={email}
                  aria-invalid={formError ? true : undefined}
                  aria-describedby={formError ? 'signup-error' : undefined}
                  onChange={(event) => setEmail(event.currentTarget.value)}
                />
                <label className="field-label" htmlFor="signup-password">
                  Password
                </label>
                <input
                  id="signup-password"
                  className="text-input"
                  type="password"
                  name="signup-password"
                  autoComplete="off"
                  required
                  value={password}
                  aria-invalid={formError ? true : undefined}
                  aria-describedby={formError ? 'signup-error' : undefined}
                  onChange={(event) => setPassword(event.currentTarget.value)}
                />
                {formError ? (
                  <p className="field-error" id="signup-error" role="alert">
                    {formError}
                  </p>
                ) : null}
                <div className="button-row">
                  <button
                    className="button-secondary"
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setEmail('');
                      setPassword('');
                      setStage('welcome');
                    }}
                  >
                    Back
                  </button>
                  <button className="button-primary" type="submit">
                    Sign up
                  </button>
                </div>
              </form>
            </div>
          ) : null}

          {stage === 'location' ? (
            <div className="onboarding-form-panel">
              <p className="eyebrow">Choose your sample location</p>
              <h1 id="page-title" ref={headingRef} tabIndex={-1}>
                Where would you like to browse?
              </h1>
              <p className="intro-copy">
                Choose a city to finish setting up this demo. Restaurants are not
                available until a location is selected.
              </p>
              <form noValidate onSubmit={handleLocationSubmit}>
                <fieldset className="location-fieldset">
                  <legend className="field-label">Sample locations</legend>
                  <div className="location-options">
                    {catalog.locations.map((location) => (
                      <label
                        className={`location-option${selectedCity === location.city ? ' location-option--selected' : ''}`}
                        key={location.id}
                      >
                        <input
                          type="radio"
                          name="selected-city"
                          value={location.city}
                          aria-label={`${location.city} (${location.stateAbbreviation})`}
                          checked={selectedCity === location.city}
                          onChange={(event) => {
                            const city = event.currentTarget.value;
                            if (isSampleCity(city)) {
                              setSelectedCity(city);
                              setFormError(null);
                            }
                          }}
                        />
                        <span>
                          <span className="location-city">{location.city}</span>
                          <span className="location-state">{location.stateAbbreviation}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {formError ? (
                  <p className="field-error" role="alert">
                    {formError}
                  </p>
                ) : null}
                <div className="button-row">
                  <button
                    className="button-secondary"
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setStage(entryPath);
                    }}
                  >
                    Back
                  </button>
                  <button className="button-primary" type="submit" disabled={!selectedCity}>
                    Continue with this location
                  </button>
                </div>
              </form>
            </div>
          ) : null}
        </section>
      )}

      {persistenceMessage ? (
        <p className="session-notice" role="status">
          {persistenceMessage}
        </p>
      ) : null}

      <section id="demo-details" className="demo-details" aria-labelledby="demo-details-title">
        <div>
          <p className="eyebrow">Demo simulation</p>
          <h2 id="demo-details-title">About this demo</h2>
          <p>
            MealMap is a demo simulation for learning purposes.
          </p>
        </div>
        <div>
          <h3>Current browser session only</h3>
          <p>
            Your demo profile and activity are kept for this browser session and
            are lost when it ends. You will need to sign in again in a
            new session.
          </p>
        </div>
      </section>
    </div>
  );
}
