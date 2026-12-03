import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  AlertSeverity,
  AlmacenValorizacion,
  IngresosResumen,
  PeriodoComparativo,
  ProductoTopRotacion,
  SedeCrecimiento,
  SystemAlert,
  TramoVencimiento,
} from '../models/dashboard-gerente.model';

@Component({
  selector: 'app-gerente-dashboard',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './gerente-dashboard.component.html',
  styleUrl: './gerente-dashboard.component.css',
})
export class GerenteDashboardComponent {
  readonly periodoIngresos = signal<PeriodoComparativo>('7d');
  readonly periodoGrafico = signal<PeriodoComparativo>('7d');
  readonly selectedAlertFilter = signal<'todas' | AlertSeverity>('todas');

  readonly ingresos = signal<IngresosResumen>({
    montoHoy: 18450.8,
    crecimiento7d: 14.8,
    crecimientoMes: 22.4,
    promedioDiario7d: 16072.1,
    promedioDiarioMes: 15074.2,
    ticketsHoy: 412,
    ticketPromedio: 44.78,
  });

  readonly almacen = signal<AlmacenValorizacion>({
    valorTotal: 246910.0,
    valorVigente: 232590.0,
    valorRiesgoVencimiento: 14320.0,
    porcentajeVigente: 94.2,
    totalSkus: 845,
    lotesActivos: 1420,
  });

  readonly sedesCrecimiento = signal<SedeCrecimiento[]>([
    {
      id: 's1',
      nombre: 'Sede Central',
      codigo: 'SED-01',
      periodoAnterior7d: 38200,
      periodoActual7d: 45230,
      crecimiento7dPct: 18.4,
      periodoAnteriorMes: 154000,
      periodoActualMes: 186340,
      crecimientoMesPct: 21.0,
      margenNetoPct: 31.5,
    },
    {
      id: 's2',
      nombre: 'Av. España',
      codigo: 'SED-02',
      periodoAnterior7d: 29400,
      periodoActual7d: 33660,
      crecimiento7dPct: 14.5,
      periodoAnteriorMes: 118500,
      periodoActualMes: 137460,
      crecimientoMesPct: 16.0,
      margenNetoPct: 29.8,
    },
    {
      id: 's3',
      nombre: 'Víctor Larco',
      codigo: 'SED-03',
      periodoAnterior7d: 24100,
      periodoActual7d: 26310,
      crecimiento7dPct: 9.2,
      periodoAnteriorMes: 96200,
      periodoActualMes: 108700,
      crecimientoMesPct: 13.0,
      margenNetoPct: 28.4,
    },
    {
      id: 's4',
      nombre: 'California',
      codigo: 'SED-04',
      periodoAnterior7d: 19800,
      periodoActual7d: 18910,
      crecimiento7dPct: -4.5,
      periodoAnteriorMes: 78000,
      periodoActualMes: 81900,
      crecimientoMesPct: 5.0,
      margenNetoPct: 26.1,
    },
  ]);

  readonly alerts = signal<SystemAlert[]>([
    {
      id: 'al-1',
      severity: 'critica',
      category: 'Vencimiento',
      title: 'Lote LOT-2025-88A vence en 12 días',
      location: 'Almacén Central · Estante B4',
      detail: 'Amoxicilina 500mg Caja x 100 — 420 unidades restantes (S/ 2,940.00)',
      timeAgo: 'Hace 15 min',
      actionLabel: 'Inmovilizar',
    },
    {
      id: 'al-2',
      severity: 'critica',
      category: 'Stock Crítico',
      title: 'Quiebre inminente de stock mínimo',
      location: 'Sede Centro Histórico',
      detail: 'Paracetamol 1g Tabletas — Solo quedan 18 unidades (Mín: 60)',
      timeAgo: 'Hace 32 min',
      actionLabel: 'Abastecer',
    },
    {
      id: 'al-3',
      severity: 'advertencia',
      category: 'Reposición',
      title: 'Solicitud #REP-0419 supera umbral habitual',
      location: 'Sede Av. España',
      detail: '18 productos solicitados por Q.F. Valeria Paredes',
      timeAgo: 'Hace 1 h',
      actionLabel: 'Revisar',
    },
    {
      id: 'al-4',
      severity: 'info',
      category: 'Caja',
      title: 'Arqueo de turno cerrado sin diferencias',
      location: 'Sede Víctor Larco',
      detail: 'Turno Mañana cerrado con S/ 4,120.50 cuadre exacto',
      timeAgo: 'Hace 2 h',
      actionLabel: 'Ver detalle',
    },
  ]);

  readonly topProductos = signal<ProductoTopRotacion[]>([
    {
      id: 'p1',
      nombre: 'Azitromicina 500mg',
      presentacion: 'Caja x 3 Tabletas recubiertas',
      unidadesVendidas: 640,
      ingresosGenerados: 11520.0,
      margenPct: 36.4,
      stockRed: 1280,
    },
    {
      id: 'p2',
      nombre: 'Losartán Potásico 50mg',
      presentacion: 'Caja x 30 Tabletas',
      unidadesVendidas: 515,
      ingresosGenerados: 9270.0,
      margenPct: 32.0,
      stockRed: 940,
    },
    {
      id: 'p3',
      nombre: 'Omeprazol 20mg',
      presentacion: 'Frasco x 30 Cápsulas',
      unidadesVendidas: 490,
      ingresosGenerados: 7840.0,
      margenPct: 41.2,
      stockRed: 1520,
    },
    {
      id: 'p4',
      nombre: 'Ibuprofeno 400mg',
      presentacion: 'Blíster x 10 Tabletas',
      unidadesVendidas: 830,
      ingresosGenerados: 6640.0,
      margenPct: 38.5,
      stockRed: 2100,
    },
  ]);

  readonly tramosVencimiento = signal<TramoVencimiento[]>([
    {
      rango: 'Crítico (< 30 días)',
      descripcion: 'Requiere liquidación o retiro FEFO inmediato',
      lotes: 18,
      valorSoles: 14320.0,
      porcentaje: 5.8,
      nivel: 'critico',
    },
    {
      rango: 'Preventivo (30 - 90 días)',
      descripcion: 'Priorizar despacho hacia sedes de alta rotación',
      lotes: 64,
      valorSoles: 38450.0,
      porcentaje: 15.6,
      nivel: 'preventivo',
    },
    {
      rango: 'Óptimo (> 90 días)',
      descripcion: 'Inventario saludable con margen amplio de venta',
      lotes: 1338,
      valorSoles: 194140.0,
      porcentaje: 78.6,
      nivel: 'optimo',
    },
  ]);

  readonly chartBars = computed(() => {
    const periodo = this.periodoGrafico();
    const sedes = this.sedesCrecimiento();

    const maxVal = Math.max(
      ...sedes.map((s) =>
        periodo === '7d'
          ? Math.max(s.periodoAnterior7d, s.periodoActual7d)
          : Math.max(s.periodoAnteriorMes, s.periodoActualMes)
      )
    );

    return sedes.map((s) => {
      const anterior = periodo === '7d' ? s.periodoAnterior7d : s.periodoAnteriorMes;
      const actual = periodo === '7d' ? s.periodoActual7d : s.periodoActualMes;
      const crecimiento = periodo === '7d' ? s.crecimiento7dPct : s.crecimientoMesPct;

      return {
        ...s,
        anterior,
        actual,
        crecimiento,
        anteriorHeightPct: Math.round((anterior / maxVal) * 100),
        actualHeightPct: Math.round((actual / maxVal) * 100),
      };
    });
  });

  readonly filteredAlerts = computed(() => {
    const filter = this.selectedAlertFilter();
    if (filter === 'todas') return this.alerts();
    return this.alerts().filter((a) => a.severity === filter);
  });
 
  setPeriodoIngresos(p: PeriodoComparativo): void {
    this.periodoIngresos.set(p);
  }

  setPeriodoGrafico(p: PeriodoComparativo): void {
    this.periodoGrafico.set(p);
  }

  setAlertFilter(filter: 'todas' | AlertSeverity): void {
    this.selectedAlertFilter.set(filter);
  }
}