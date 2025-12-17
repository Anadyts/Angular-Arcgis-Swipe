import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import '@arcgis/map-components/components/arcgis-map'
import { ArcgisMap } from '@arcgis/map-components/components/arcgis-map';
import TileLayer from '@arcgis/core/layers/TileLayer'
import Swipe from '@arcgis/core/widgets/Swipe';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class App {
  mapComponent!: ArcgisMap
  oceanBasemapUrl: string = 'https://services.arcgisonline.com/arcgis/rest/services/Ocean/World_Ocean_Base/MapServer'
  worldStreetMapUrl: string = 'https://services.arcgisonline.com/arcgis/rest/services/World_Street_Map/MapServer'

  arcgisViewReadyChange(event: any){
    this.mapComponent = event.target as ArcgisMap

    const oceanBasemap = new TileLayer({
      url: this.oceanBasemapUrl
    })

    const worldStreetMap = new TileLayer({
      url: this.worldStreetMapUrl
    })

    this.mapComponent.map!.addMany([oceanBasemap, worldStreetMap])

    const swipe = new Swipe({
      view: this.mapComponent.view, 
      leadingLayers: [oceanBasemap], 
      trailingLayers: [worldStreetMap],
      direction: "horizontal", 
      position: 50 
    });

    
    this.mapComponent.view.ui.add(swipe);
  }
}
