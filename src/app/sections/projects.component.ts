import { Component, DestroyRef, inject } from "@angular/core";
import { PROJECTS } from "./projects.data";
import { PreferencesService } from "../core/preferences.service";
import { IconComponent } from "./icon.component";

@Component({
  selector: "app-projects",
  standalone: true,
  imports: [IconComponent],
  template: `<section id="projects" class="document-section">
    <div class="section-title">
      <app-icon name="grid" />
      <h2>{{ p.text("Selected projects", "Progetti selezionati") }}</h2>
      <span class="section-count">{{ projects.length }}</span>
    </div>
    <p class="section-description">
      {{ p.text("What I built, why I built it and the decisions behind it.", "Cosa ho realizzato, perché e con quali scelte di progettazione.") }}
    </p>
    <div class="project-database">
      <div class="database-header" aria-hidden="true">
        <span>Aa &nbsp; {{ p.text("Name", "Nome") }}</span>
        <span>↳ &nbsp; {{ p.text("Focus", "Ambito") }}</span>
        <span>◉ &nbsp; {{ p.text("Status", "Stato") }}</span>
      </div>
    @for (project of projects; track project.slug) {
      <details class="project" [id]="project.slug" [open]="project.slug === 'wildlife-monitoring'">
        <summary (click)="toggleProject($event)">
          <span class="project-name"><app-icon name="chevron" /><app-icon [name]="project.art === 'cli' ? 'code' : 'page'" /><strong>{{ project.title }}</strong></span>
          <span class="project-area"><span class="tag" [class.tag-purple]="project.category === 'tooling'">{{ project.category === 'backend' ? 'Backend' : p.text('Developer tools', 'Strumenti') }}</span></span>
          <span class="project-status"><span class="status" [class.in-progress]="project.slug === 'wildlife-monitoring'"><i></i>{{ p.text(project.status, project.statusIt) }}</span></span>
        </summary>
        <div class="project-document">
          <p class="project-context">{{ p.text(project.context, project.contextIt) }}</p>
        @if (project.slug === 'wildlife-monitoring') {
          <dl class="case-study">
            <div>
              <dt>{{ p.text("The problem", "Il problema") }}</dt>
              <dd>{{ p.text("Wildlife observations in parks around Łódź need a reliable record of where a detection happened, even when the physical sensor is moved later.", "Le osservazioni della fauna nei parchi di Łódź richiedono una registrazione affidabile del luogo di ogni rilevamento, anche quando il sensore fisico viene successivamente spostato.") }}</dd>
            </div>
            <div>
              <dt>{{ p.text("My contribution", "Il mio contributo") }}</dt>
              <dd>{{ p.text("I did the whole system design and built the NestJS backend, the PostgreSQL data model, the React frontend and the Google Cloud deployment, including messaging, delivery and observability. A teammate built the initial SpeciesNet worker.", "Ho curato l’intera progettazione del sistema e realizzato il backend NestJS, il modello dati PostgreSQL, il frontend React e il deployment su Google Cloud, inclusi messaggistica, rilascio e osservabilità. Un collega ha realizzato la versione iniziale del worker SpeciesNet.") }}</dd>
            </div>
            <div>
              <dt>{{ p.text("System design", "Architettura") }}</dt>
              <dd>{{ p.text("Uploads are decoupled from inference: the API stores the photo in Cloud Storage and queues it in RabbitMQ, the worker classifies it, and the API persists the result. Quorum queues, a delivery limit and dead-letter queues contain failing messages, which are stored for inspection. Live detections reach signed-in users over Server-Sent Events, with replay after a reconnect.", "Gli upload sono separati dall’inferenza: l’API salva la foto in Cloud Storage e la accoda in RabbitMQ, il worker la classifica e l’API salva il risultato. Code quorum, un limite di consegne e code dead-letter isolano i messaggi che falliscono, poi conservati per l’analisi. I nuovi rilevamenti arrivano agli utenti autenticati con Server-Sent Events, con recupero dopo una riconnessione.") }}</dd>
            </div>
            <div>
              <dt>{{ p.text("Cloud and operations", "Cloud e operatività") }}</dt>
              <dd>{{ p.text("Google Cloud provisioned with Terraform: a global HTTPS load balancer in front of a VM with no public IP, Cloud NAT for egress, SSH through Identity-Aware Proxy, Secret Manager and private buckets. CI tests the code, validates Terraform and publishes images tagged by commit SHA. PostgreSQL is backed up every 6 hours; Prometheus, Loki and Grafana cover metrics, logs and alerts.", "Google Cloud creato con Terraform: un load balancer HTTPS globale davanti a una VM senza IP pubblico, Cloud NAT per il traffico in uscita, SSH tramite Identity-Aware Proxy, Secret Manager e bucket privati. La CI testa il codice, valida Terraform e pubblica immagini identificate dallo SHA del commit. PostgreSQL viene salvato ogni 6 ore; Prometheus, Loki e Grafana coprono metriche, log e alert.") }}</dd>
            </div>
            <div>
              <dt>{{ p.text("Key engineering decision", "Scelta di progettazione centrale") }}</dt>
              <dd>{{ p.text("Separate the physical sensor from its deployments. Each detection belongs to a deployment, so relocating a device creates a new deployment instead of changing the location attached to past observations.", "Separare il sensore fisico dalle sue installazioni. Ogni rilevamento appartiene a un’installazione: spostare un dispositivo crea una nuova installazione senza modificare il luogo delle osservazioni precedenti.") }}</dd>
            </div>
          </dl>
          <div class="inline-model" [attr.aria-label]="p.text('One sensor has many deployments; each deployment has many detections.', 'Un sensore ha più installazioni; ogni installazione ha più rilevamenti.')">
            <code>Sensor</code><span>1 → n</span><code>Deployment</code><span>1 → n</span><code>Detection</code>
          </div>
          <p class="project-notes">{{ p.text("Trade-offs: a single VM running Docker Compose keeps the deployment simple but is a single point of failure, and the live stream holds subscribers in memory, so it assumes one API instance. Ingestion is idempotent, so retries do not duplicate detections. Still to do: automated deploys, a rehearsed database restore and load testing. I have also drawn AWS designs, including a multi-AZ one; they are not deployed.", "Compromessi: una sola VM con Docker Compose semplifica il deployment ma è un single point of failure, e lo stream in tempo reale tiene gli iscritti in memoria, quindi presuppone una sola istanza dell’API. L’ingestione è idempotente: i nuovi tentativi non duplicano i rilevamenti. Da fare: deploy automatici, una prova di ripristino del database e load test. Ho anche disegnato architetture AWS, tra cui una multi-AZ, non distribuite.") }}</p>
        } @else {
          <p class="project-description">{{ p.text(project.description, project.descriptionIt) }}</p>
          <p class="project-notes">{{ p.text(project.notes, project.notesIt) }}</p>
        }
        <p class="project-tech">{{ project.tech }}</p>
        <a class="inline-link" [href]="github + project.slug" target="_blank" rel="noopener noreferrer">{{ p.text("Read the repository", "Esplora il repository") }}<app-icon name="arrow" /></a>
        </div>
      </details>
    }
    </div>
  </section>`,
})
export class ProjectsComponent {
  readonly p = inject(PreferencesService);
  readonly projects = PROJECTS;
  private readonly animations = new Map<HTMLDetailsElement, { animation: Animation; opening: boolean }>();
  private readonly destroy = inject(DestroyRef).onDestroy(() => {
    for (const [element, state] of this.animations) {
      state.animation.cancel();
      element.style.removeProperty("height");
      element.style.removeProperty("overflow");
    }
    this.animations.clear();
  });

  toggleProject(event: MouseEvent): void {
    const summary = event.currentTarget as HTMLElement;
    const element = summary.parentElement as HTMLDetailsElement;
    const previous = this.animations.get(element);
    const opening = previous ? !previous.opening : !element.open;
    event.preventDefault();
    const start = element.getBoundingClientRect().height;
    previous?.animation.cancel();
    this.animations.delete(element);
    element.style.removeProperty("height");
    element.style.removeProperty("overflow");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.open = opening;
      return;
    }
    element.open = true;
    const end = opening
      ? element.getBoundingClientRect().height
      : summary.getBoundingClientRect().height;
    element.style.height = `${start}px`;
    element.style.overflow = "clip";
    const animation = element.animate(
      { height: [`${start}px`, `${end}px`] },
      { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    this.animations.set(element, { animation, opening });
    animation.onfinish = () => {
      element.open = opening;
      element.style.removeProperty("height");
      element.style.removeProperty("overflow");
      this.animations.delete(element);
    };
  }

  readonly github = "https://github.com/MicheleGravagnone/";
}
