# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Versionado Semántico](https://semver.org/).

## [2026-12-24] - b30589b

primera version de las pantallas de razas.

### Componentes

- **front/src/app/components/campaign/adyd-campaign-detail/adyd-campaign-detail.ts** — modificado.
- **front/src/app/components/campaign/adyd-campaign-grid/campaign-grid.ts** — modificado.
- **front/src/app/components/campaign/adyd-campaign-races/adyd-campaign-races.ts** — modificado.
- **front/src/app/components/campaign/adyd-new-campaign/adyd-new-campaign.ts** — modificado.
- **front/src/app/components/campaign/campaign-router.ts** — modificado.
- **front/src/app/components/races/adyd-races-grid/adyd-races-grid.css** — añadido.
- **front/src/app/components/races/adyd-races-grid/adyd-races-grid.html** — añadido.
- **front/src/app/components/races/adyd-races-grid/adyd-races-grid.ts** — añadido.
- **front/src/app/components/races/adyd-races.resolver.ts** — añadido.
- **front/src/app/components/races/races-router.ts** — añadido.

### Servicios y lógica de negocio

- **front/src/app/components/campaign/adyd-campaign-forms/campaign-formly.service.ts** — renombrado a `front/src/app/service/campaign/campaign-formly.service.ts`.
- **front/src/app/service/races/races-formly.ts** — añadido.

### Configuración y dependencias

- **front/src/app/app-routing.ts** — modificado.
- **front/src/app/app.config.ts** — modificado.
- **front/src/app/app.ts** — modificado.

### Tests

- **front/src/app/components/campaign/adyd-campaign-forms/campaign-formly.service.spec.ts** — renombrado a `front/src/app/service/campaign/campaign-formly.service.spec.ts`.
- **front/src/app/components/races/adyd-races-grid/adyd-races-grid.spec.ts** — añadido.
- **front/src/app/components/races/adyd-races.resolver-resolver.spec.ts** — añadido.
- **front/src/app/redux/races/races.redux.reducer.spec.ts** — añadido.
- **front/src/app/redux/races/races.selector.selectors.spec.ts** — añadido.
- **front/src/app/service/races/races-formly.spec.ts** — añadido.

### Otros

- **front/src/app/redux/campaign/campaign.reducer.ts** — modificado.
- **front/src/app/redux/campaign/campaign.selector.selectors.ts** — renombrado a `front/src/app/redux/campaign/campaign.selectors.ts`.
- **front/src/app/redux/races/races.actions.ts** — añadido.
- **front/src/app/redux/races/races.reducer.ts** — añadido.
- **front/src/app/redux/races/races.selectors.ts** — añadido.

## [2026-12-09] - ca1a964

menú lateral con los permisos por RBAC para admin.

### Componentes

- **front/src/app/components/default-intro/default-intro.css** — añadido.
- **front/src/app/components/default-intro/default-intro.html** — añadido.
- **front/src/app/components/default-intro/default-intro.ts** — añadido.

### Servicios y lógica de negocio

- **front/src/app/service/permission/permission-api.gateway.ts.ts** — añadido.
- **front/src/app/service/permission/permission.gateway.ts.ts** — añadido.
- **front/src/app/service/permission/permission.interactor.ts** — añadido.

### Configuración y dependencias

- **front/package.json** — modificado.
- **front/src/app/app-routing.ts** — modificado.
- **front/src/app/app.config.ts** — modificado.
- **front/src/app/app.html** — modificado.
- **front/src/app/app.ts** — modificado.

### Tests

- **front/src/app/components/default-intro/default-intro.spec.ts** — añadido.
- **front/src/app/service/permission/permission-api.gateway.spec.ts** — añadido.
- **front/src/app/service/permission/permission.interactor.spec.ts** — añadido.

## [2026-12-08] - f615615

Merge pull request #8 from gilmith/tab_clases_personajes_campaña. Tab clases personajes campaña.

### Componentes

- **front/src/app/components/campaign/adyd-campaign-detail/adyd-campaign-detail.html** — modificado.
- **front/src/app/components/campaign/adyd-campaign-detail/adyd-campaign-detail.ts** — modificado.
- **front/src/app/components/campaign/adyd-campaign-player-class/adyd-campaign-player-class.css** — añadido.
- **front/src/app/components/campaign/adyd-campaign-player-class/adyd-campaign-player-class.html** — añadido.
- **front/src/app/components/campaign/adyd-campaign-player-class/adyd-campaign-player-class.ts** — añadido.
- **front/src/app/components/campaign/adyd-campaign-races/adyd-campaign-races.html** — modificado.
- **front/src/app/components/campaign/adyd-campaign-races/adyd-campaign-races.ts** — modificado.
- **front/src/app/components/campaign/adyd-campaign-summary/adyd-campaign-summary.ts** — modificado.
- **front/src/app/components/campaign/adyd-card-content-campaign-2/adyd-card-content-campaign-2.ts** — modificado.
- **front/src/app/components/campaign/campaign-grid/campaign-grid.ts** — modificado.
- **front/src/app/components/campaign/campaign-resolver.ts** — modificado.

### Servicios y lógica de negocio

- **front/src/app/service/auth-service.ts** — modificado.
- **front/src/app/service/campaign/campaign-api.gateway.ts** — modificado.
- **front/src/app/service/campaign/campaign-form.adapter.ts** — modificado.
- **front/src/app/service/campaign/campaign.gateway.ts** — modificado.
- **front/src/app/service/campaign/interactors/add-race-to-campaign.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/races/add-race-to-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/create-campaign.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/campaign/create-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/del-race-to-campaing.interactor.ts.ts** — renombrado a `front/src/app/service/campaign/interactors/races/del-race-to-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/delete-campaign.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/campaign/delete-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/get-campaign.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/campaign/get-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/get-campaigns.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/campaign/get-campaigns.interactor.ts`.
- **front/src/app/service/campaign/interactors/get-race-by-campaign.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/races/get-race-by-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/player-class/add-player-class-to-campaign.interactor.ts** — añadido.
- **front/src/app/service/campaign/interactors/player-class/del-player-class-to-campaign.interactor.ts** — añadido.
- **front/src/app/service/campaign/interactors/player-class/get-player-class-by-campaign.ts** — añadido.
- **front/src/app/service/campaign/interactors/update-campaign.interactor.ts** — renombrado a `front/src/app/service/campaign/interactors/campaign/update-campaign.interactor.ts`.
- **front/src/app/service/campaign/interactors/utils.ts** — añadido.
- **front/src/app/service/player-class/interactors/getall-player-class.interactor.ts** — añadido.
- **front/src/app/service/player-class/player-class-api.gateway.ts** — añadido.
- **front/src/app/service/player-class/player-class.gateway.ts** — añadido.
- **front/src/app/service/player-class/player-class.model.ts** — añadido.
- **front/src/app/service/races/race-api.gateway.ts** — modificado.

### Configuración y dependencias

- **front/.gitignore** — modificado.
- **front/angular.json** — modificado.
- **front/opencode.jsonc** — añadido.
- **front/package.json** — modificado.
- **front/src/app/app.config.ts** — modificado.
- **front/src/app/app.ts** — modificado.
- **opemcode.jsonc** — añadido.

### Tests

- **front/src/app/components/campaign/adyd-campaign-player-class/adyd-campaign-player-class.spec.ts** — añadido.
- **front/src/app/service/campaign/interactors/add-race-to-campaign.interactor.ts.spec.ts** — renombrado a `front/src/app/service/campaign/interactors/races/add-race-to-campaign.interactor.spec.ts`.
- **front/src/app/service/campaign/interactors/del-race-to-campaing.interactor.ts.spec.ts** — renombrado a `front/src/app/service/campaign/interactors/races/del-race-to-campaign.interactor.spec.ts`.
- **front/src/app/service/campaign/interactors/player-class/add-player-class-to-campaign.interactor.spec.ts** — añadido.
- **front/src/app/service/campaign/interactors/player-class/del-player-class-to-campaign.interactor.spec.ts** — añadido.
- **front/src/app/service/campaign/interactors/player-class/get-player-class-by-campaign.spec.ts** — añadido.

