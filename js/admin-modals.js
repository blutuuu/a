/* Blutu — Modales de Edición y Panel Administrador (Carga Bajo Demanda) */
const ADMIN_MODALS_TEMPLATE = `  <!-- MODAL DE ENTRADA A MODO ADMINISTRADOR (SOLO BOTÓN DE GOOGLE) -->
  <div id="passwordModal" style="display: none; align-items: center; justify-content: center; position: fixed; inset: 0; background: rgba(5, 5, 8, 0.82); backdrop-filter: blur(8px); z-index: 99999;" onclick="if(event.target===this) closePasswordModal()">
    <div style="background: rgba(13, 15, 20, 0.96); padding: 18px; border: 1px solid var(--accent-light); border-radius: 50%; box-shadow: 0 0 35px rgba(90, 116, 191, 0.55); display: flex; align-items: center; justify-content: center;">
      <button type="button" id="googleAdminAuthBtn" onclick="handleGoogleSignIn()" style="background: #ffffff; border: none; width: 68px; height: 68px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(0,0,0,0.6); transition: all 0.25s ease;" onmouseover="this.style.transform='scale(1.1)'; this.style.boxShadow='0 0 30px rgba(255,255,255,0.85)';" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.6)';" title="Continuar con Google">
        <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
      </button>
    </div>
  </div>

  <!-- PANEL ADMINISTRADOR Y MODALES DE EDICIÓN -->
  <div id="adminModal" class="modal" onclick="if(event.target===this) closeAdminModal()" style="display: none;"></div>\n` + "  <!-- MODAL DE CONFIRMACIÓN PARA ELIMINAR PUBLICACIÓN (SEGURO EN IFRAMES, MÓVIL Y ESCRITORIO) -->\n  <div id=\"deletePostConfirmModal\" class=\"modal\" onclick=\"if(event.target===this) closeDeletePostConfirmModal()\" style=\"display: none; position: fixed; z-index: 100002; top: 0; left: 0; width: 100%; height: 100%; background: rgba(5, 5, 8, 0.94); backdrop-filter: blur(8px); justify-content: center; align-items: center; padding: 15px; box-sizing: border-box;\">\n    <div class=\"blog-modal-box\" style=\"max-width: 480px; width: 100%; padding: 28px 24px; text-align: center; border: 1px solid #b33636; box-shadow: 0 0 35px rgba(180, 50, 50, 0.4); border-radius: 12px; background: #090b10;\">\n      <div id=\"deletePostConfirmIcon\" style=\"font-size: 2.2rem; margin-bottom: 8px;\">🕯️</div>\n      <h3 id=\"deletePostConfirmTitle\" style=\"color: #ff8080; font-family: 'Cinzel', serif; font-size: 1.4rem; margin-bottom: 12px; letter-spacing: 1px;\">¿Eliminar Publicación?</h3>\n      <p id=\"deletePostConfirmMessage\" style=\"color: #d1d5e4; font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.5; margin-bottom: 24px; word-break: break-word;\">\n        ¿Estás seguro de que deseas eliminar esta publicación? Esta acción borrará el artículo de la página y de la base de datos.\n      </p>\n      <div style=\"display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;\">\n        <button type=\"button\" onclick=\"closeDeletePostConfirmModal()\" class=\"admin-btn\" style=\"padding: 8px 20px; font-size: 0.9rem; background: rgba(255, 255, 255, 0.08); border: 1px solid var(--border-color); color: var(--accent-light); border-radius: 4px; cursor: pointer;\">\n          Cancelar\n        </button>\n        <button type=\"button\" id=\"deletePostConfirmAcceptBtn\" class=\"admin-btn btn-delete-post\" style=\"padding: 8px 22px; font-size: 0.9rem; font-weight: bold; background: rgba(180, 50, 50, 0.35); border: 1px solid #ff4d4d; color: #ff9999; border-radius: 4px; cursor: pointer;\">\n          🗑️ Sí, Eliminar\n        </button>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL PARA INSERTAR IMAGEN CON TÍTULO -->\n  <div id=\"insertImageModal\" class=\"modal\" onclick=\"if(event.target===this) closeInsertImageModal()\" style=\"display: none; z-index: 100000;\">\n    <div class=\"blog-modal-box\" style=\"max-width: 500px; padding: 25px;\">\n      <span class=\"close-blog-modal\" onclick=\"closeInsertImageModal()\">×</span>\n      <h2 id=\"insertImageModalTitle\" style=\"font-size: 1.5rem; margin-bottom: 15px; border-bottom: 1px solid var(--accent-blue); padding-bottom: 8px; color: var(--white);\">🖼️ Insertar Imagen</h2>\n      \n      <div class=\"admin-form-group\" style=\"margin-bottom: 15px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 5px;\">URL de la Imagen:</label>\n        <input type=\"text\" id=\"modalImgUrl\" placeholder=\"Ej: https://ejemplo.com/imagen.jpg\" oninput=\"handleModalImgUrlInputForAura(this.value)\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 1rem;\">\n      </div>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 15px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 5px;\">Pie de Foto (Opcional):</label>\n        <input type=\"text\" id=\"modalImgCaption\" placeholder=\"Ej: La joven en el lecho de muerte, 1840\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 1rem;\">\n      </div>\n\n      <div id=\"modalImgFitGroup\" class=\"admin-form-group\" style=\"margin-bottom: 15px; display: none;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 6px;\">Recorte de Miniatura:</label>\n        <button type=\"button\" class=\"admin-btn\" onclick=\"openBlogThumbCropModal('modal-cover')\" style=\"margin-top: 0; width: 100%; min-height: 44px; padding: 9px 14px; font-size: 0.95rem; background: rgba(90, 116, 191, 0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-weight: bold; touch-action: manipulation;\">\n          ✂️ Recortar y Ajustar Miniatura\n        </button>\n      </div>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 20px; padding: 11px 12px; background: rgba(5, 5, 8, 0.72); border: 1px solid rgba(90, 116, 191, 0.45); border-radius: 8px;\">\n        <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;\">\n          <label style=\"color: var(--white); font-size: 0.96rem; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; margin: 0;\">\n            <input type=\"checkbox\" id=\"modalImgUseAuraCheckbox\" checked onchange=\"toggleModalImgUseAura(this.checked)\" style=\"width: 17px; height: 17px; accent-color: var(--accent-blue); cursor: pointer;\">\n            <span>✨ Usar color de aura en esta imagen</span>\n          </label>\n          <span id=\"modalImgAuraScanStatus\" style=\"font-size: 0.78rem; color: var(--text-muted); font-style: italic;\">Escaneo único al insertar</span>\n        </div>\n        <div id=\"modalImgAuraControlsWrap\" style=\"display: flex; gap: 8px; align-items: center; flex-wrap: wrap; transition: opacity 0.2s ease;\">\n          <input type=\"color\" id=\"modalImgAuraPicker\" value=\"#5a74bf\" oninput=\"handleModalImgManualAuraColor(this.value)\" style=\"width: 40px; height: 36px; padding: 2px; background: #050508; border: 1px solid var(--accent-blue); cursor: pointer; border-radius: 4px;\">\n          <input type=\"text\" id=\"modalImgAura\" placeholder=\"#5A74BF\" style=\"flex: 1; min-width: 105px; padding: 8px 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 0.95rem; font-family: monospace;\" oninput=\"handleModalImgManualAuraText(this.value)\">\n          <button type=\"button\" class=\"admin-btn\" onclick=\"rescanModalImgAuraFromUrl(true)\" title=\"Extraer el color dominante de esta imagen una sola vez\" style=\"margin-top: 0; width: auto; background: rgba(90, 116, 191, 0.16); border: 1px solid var(--border-color); color: var(--accent-light); padding: 7px 10px; border-radius: 4px; font-size: 0.84rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; touch-action: manipulation;\">\n            🔄 Extraer\n          </button>\n          <button type=\"button\" class=\"admin-btn\" onclick=\"pickPixelColorForAura('modalImgAura', 'modalImgAuraPicker', 'modalImgUrl')\" title=\"Tomar color exacto de un píxel de la imagen\" style=\"margin-top: 0; width: auto; background: rgba(90, 116, 191, 0.2); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 7px 10px; border-radius: 4px; font-size: 0.84rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; font-weight: bold; white-space: nowrap; touch-action: manipulation;\">\n            🧪 Pipeta\n          </button>\n        </div>\n      </div>\n\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;\">\n        <button type=\"button\" id=\"modalImgRemoveBtn\" class=\"admin-btn\" onclick=\"removeImageFromInsertModal()\" style=\"display: none; background: rgba(180, 50, 50, 0.25); border: 1px solid #ff4d4d; color: #ff9999;\">🗑️ Quitar</button>\n        <div style=\"display: flex; justify-content: flex-end; gap: 12px; margin-left: auto;\">\n          <button type=\"button\" class=\"admin-btn\" onclick=\"closeInsertImageModal()\" style=\"background: rgba(255,255,255,0.1); color: #ccc;\">Cancelar</button>\n          <button type=\"button\" id=\"modalImgConfirmBtn\" class=\"admin-btn\" onclick=\"confirmInsertImageModal()\" style=\"background: var(--accent-blue); color: #fff; font-weight: bold;\">Insertar Imagen</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL DE RECORTE TÁCTIL CON FORMA DE MINIATURA SIMULADA -->\n  <div id=\"blogThumbCropModal\" class=\"modal\" onclick=\"if(event.target===this) closeBlogThumbCropModal()\" style=\"display: none;\">\n    <div class=\"thumb-crop-modal-box\">\n      <span class=\"close-blog-modal\" onclick=\"closeBlogThumbCropModal()\" style=\"top: 8px; right: 14px;\">×</span>\n      <h2 style=\"font-family: 'Cinzel', serif; font-size: 1.2rem; color: var(--white); margin-bottom: 4px; padding-right: 22px; border-bottom: 1px solid var(--accent-blue); padding-bottom: 6px;\">\n        ✂️ Recortar Miniatura\n      </h2>\n      <p style=\"font-family: 'Cormorant Garamond', serif; font-size: 0.95rem; color: var(--text-muted); margin: 0 0 6px 0; line-height: 1.3;\">\n        Arrastra para mover y pellizca o desliza para acercar y alejar.\n      </p>\n\n      <div id=\"thumbCropStage\">\n        <div id=\"thumbCropViewport\">\n          <img id=\"thumbCropImg\" alt=\"Miniatura simulada\" decoding=\"async\">\n          <div class=\"thumb-crop-mask\"></div>\n          <div class=\"thumb-crop-grid\"></div>\n        </div>\n        <div id=\"thumbCropLoading\" style=\"position: absolute; inset: 0; background: rgba(5, 5, 8, 0.86); display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; z-index: 6; color: var(--accent-light); font-family: 'Cormorant Garamond', serif; font-size: 0.98rem;\">\n          <span class=\"comments-spinner\"></span>\n          <span>Cargando miniatura...</span>\n        </div>\n      </div>\n\n      <div class=\"thumb-crop-zoom-row\">\n        <button type=\"button\" class=\"thumb-crop-step-btn\" onclick=\"stepBlogThumbCropZoom(-0.15)\" aria-label=\"Alejar\">−</button>\n        <input type=\"range\" id=\"thumbCropZoomSlider\" min=\"0.6\" max=\"4\" step=\"0.01\" value=\"1\" oninput=\"handleBlogThumbCropSliderInput(this.value)\">\n        <button type=\"button\" class=\"thumb-crop-step-btn\" onclick=\"stepBlogThumbCropZoom(0.15)\" aria-label=\"Acercar\">+</button>\n      </div>\n\n      <div class=\"thumb-crop-presets-row\">\n        <div style=\"display: flex; gap: 6px; flex-wrap: wrap;\">\n          <button type=\"button\" class=\"thumb-crop-preset-btn\" onclick=\"resetBlogThumbCropState('fit')\">Ver completa</button>\n          <button type=\"button\" class=\"thumb-crop-preset-btn\" onclick=\"resetBlogThumbCropState('cover')\">Centrar</button>\n        </div>\n        <span id=\"thumbCropZoomLabel\" style=\"font-family: 'Cinzel', serif; font-size: 0.82rem; color: var(--accent-light); font-weight: bold;\">100%</span>\n      </div>\n\n      <div style=\"display: flex; gap: 10px; justify-content: flex-end;\">\n        <button type=\"button\" class=\"admin-btn\" onclick=\"closeBlogThumbCropModal()\" style=\"margin-top: 0; width: auto; min-height: 44px; padding: 8px 16px; font-size: 0.95rem; background: rgba(255,255,255,0.08); border: 1px solid var(--border-color); color: #d0d5e6; border-radius: 8px;\">Cancelar</button>\n        <button type=\"button\" class=\"admin-btn\" onclick=\"confirmBlogThumbCropModal()\" style=\"margin-top: 0; flex: 1; min-height: 44px; padding: 8px 18px; font-size: 0.98rem; background: var(--accent-blue); border: 1px solid var(--accent-light); color: #fff; font-weight: bold; border-radius: 8px;\">Guardar Miniatura</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL DE PIPETA / CUENTAGOTAS PARA SELECCIONAR PÍXEL DE LA IMAGEN -->\n  <div id=\"pixelCanvasModal\" class=\"modal\" onclick=\"if(event.target===this) closePixelCanvasModal()\" style=\"display: none; z-index: 200000;\">\n    <div class=\"blog-modal-box\" style=\"width: min(94vw, 620px); max-width: 620px; padding: 16px; text-align: center;\">\n      <span class=\"close-blog-modal\" onclick=\"closePixelCanvasModal()\">×</span>\n      <h2 style=\"font-size: 1.25rem; margin-bottom: 8px; color: var(--white); border-bottom: 1px solid var(--accent-blue); padding-bottom: 6px; padding-right: 24px;\">\n        🧪 Escoger Color de Píxel de la Imagen\n      </h2>\n      <p style=\"font-size: 0.84rem; color: var(--text-muted); margin-bottom: 10px; line-height: 1.35;\">\n        Toca o desliza el dedo sobre la imagen para buscar el color exacto y pulsa <strong style=\"color: var(--accent-light);\">Usar Este Color</strong>.\n      </p>\n\n      <div id=\"pixelCanvasStage\">\n        <div id=\"pixelCanvasWrap\">\n          <canvas id=\"pixelPickerCanvas\" width=\"600\" height=\"400\"></canvas>\n          <div id=\"pixelCrosshair\"></div>\n          <div id=\"pixelLoupeWrap\">\n            <canvas id=\"pixelLoupeCanvas\" width=\"88\" height=\"88\"></canvas>\n          </div>\n        </div>\n        <div id=\"pixelCanvasLoading\">\n          <div class=\"pixel-loading-spinner\"></div>\n          <span id=\"pixelCanvasLoadingText\">Cargando imagen para lectura de píxeles...</span>\n        </div>\n      </div>\n\n      <div style=\"display: flex; align-items: center; justify-content: space-between; background: rgba(5,5,8,0.85); border: 1px solid var(--border-color); padding: 10px 12px; border-radius: 6px; flex-wrap: wrap; gap: 10px;\">\n        <div style=\"display: flex; align-items: center; gap: 10px;\">\n          <div id=\"pixelColorSwatch\" style=\"width: 34px; height: 34px; border-radius: 6px; border: 2px solid rgb(255, 255, 255); background: rgb(90, 116, 191); flex-shrink: 0;\"></div>\n          <div style=\"text-align: left;\">\n            <span id=\"pixelColorHexVal\" style=\"font-family: monospace; font-size: 1.08rem; color: var(--white); font-weight: bold; display: block;\">#5A74BF</span>\n            <span id=\"pixelColorRgbVal\" style=\"font-size: 0.78rem; color: var(--text-muted);\">rgb(90, 116, 191)</span>\n          </div>\n        </div>\n        <div style=\"display: flex; gap: 8px; margin-left: auto;\">\n          <button type=\"button\" class=\"admin-btn\" onclick=\"closePixelCanvasModal()\" style=\"background: rgba(255,255,255,0.1); color: #ccc;\">Cancelar</button>\n          <button type=\"button\" id=\"pixelConfirmBtn\" class=\"admin-btn\" onclick=\"confirmPixelColorSelection()\" style=\"background: var(--accent-blue); color: #fff; font-weight: bold;\">✅ Usar Este Color</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL PARA INSERTAR ENLACE EN PUBLICACIÓN -->\n  <div id=\"insertLinkModal\" class=\"modal\" onclick=\"if(event.target===this) closeInsertLinkModal()\" style=\"display: none; z-index: 100000;\">\n    <div class=\"blog-modal-box\" style=\"max-width: 500px; padding: 25px;\">\n      <span class=\"close-blog-modal\" onclick=\"closeInsertLinkModal()\">×</span>\n      <h2 style=\"font-size: 1.5rem; margin-bottom: 15px; border-bottom: 1px solid var(--accent-blue); padding-bottom: 8px; color: var(--white);\">🔗 Insertar Enlace en la Publicación</h2>\n      \n      <div class=\"admin-form-group\" style=\"margin-bottom: 15px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 5px;\">Texto del Enlace:</label>\n        <input type=\"text\" id=\"modalLinkText\" placeholder=\"Ej: Visita mi Spotify / Leer más aquí\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 1rem;\">\n      </div>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 20px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 5px;\">Dirección URL del Enlace:</label>\n        <input type=\"text\" id=\"modalLinkUrl\" placeholder=\"Ej: https://open.spotify.com/...\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 1rem;\">\n      </div>\n\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;\">\n        <button type=\"button\" id=\"modalLinkRemoveBtn\" class=\"admin-btn\" onclick=\"removeLinkFromInsertModal()\" style=\"display: none; background: rgba(180, 50, 50, 0.25); border: 1px solid #ff4d4d; color: #ff9999;\">🔗 Quitar Enlace</button>\n        <div style=\"display: flex; justify-content: flex-end; gap: 12px; margin-left: auto;\">\n          <button type=\"button\" class=\"admin-btn\" onclick=\"closeInsertLinkModal()\" style=\"background: rgba(255,255,255,0.1); color: #ccc;\">Cancelar</button>\n          <button type=\"button\" class=\"admin-btn\" onclick=\"confirmInsertLinkModal()\" style=\"background: var(--accent-blue); color: #fff; font-weight: bold;\">Aplicar Enlace</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL PARA CAMBIAR COLOR DE TEXTO EN PUBLICACIÓN -->\n  <div id=\"insertColorModal\" class=\"modal\" onclick=\"if(event.target===this) closeInsertColorModal()\" style=\"display: none; z-index: 100000;\">\n    <div class=\"blog-modal-box\" style=\"max-width: 520px; padding: 25px;\">\n      <span class=\"close-blog-modal\" onclick=\"closeInsertColorModal()\">×</span>\n      <h2 style=\"font-size: 1.5rem; margin-bottom: 15px; border-bottom: 1px solid var(--accent-blue); padding-bottom: 8px; color: var(--white);\">🎨 Color de Texto Seleccionado</h2>\n      \n      <div class=\"admin-form-group\" style=\"margin-bottom: 15px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 5px;\">Texto Seleccionado:</label>\n        <input type=\"text\" id=\"modalColorText\" placeholder=\"Texto a colorear...\" oninput=\"updateColorPreview()\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 1rem;\">\n      </div>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 15px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 8px;\">Colores Rápidos del Tema:</label>\n        <div id=\"colorSwatchesContainer\" style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;\">\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#5A74BF')\" style=\"background: #5A74BF; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Azul Blutu\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#8CA2E6')\" style=\"background: #8CA2E6; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Azul Claro\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#FF4D4D')\" style=\"background: #FF4D4D; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Rojo Carmesí\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#FFD11A')\" style=\"background: #FFD11A; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Dorado / Amarillo\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#4DFF88')\" style=\"background: #4DFF88; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Verde Esmeralda\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#D14DFF')\" style=\"background: #D14DFF; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Púrpura Místico\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#00FFFF')\" style=\"background: #00FFFF; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Cian\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#FF8800')\" style=\"background: #FF8800; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Naranja\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#FF80BF')\" style=\"background: #FF80BF; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Rosado\"></button>\n          <button type=\"button\" class=\"color-swatch-btn\" onclick=\"selectColorPreset('#FFFFFF')\" style=\"background: #FFFFFF; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; cursor: pointer;\" title=\"Blanco Puro\"></button>\n        </div>\n      </div>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 20px;\">\n        <label style=\"color: var(--accent-light); font-size: 1rem; display: block; margin-bottom: 5px;\">Color Personalizado:</label>\n        <div style=\"display: flex; gap: 10px; align-items: center;\">\n          <input type=\"color\" id=\"modalColorPicker\" value=\"#8CA2E6\" oninput=\"syncTextColorFromPicker(this.value)\" style=\"width: 48px; height: 42px; padding: 2px; background: #050508; border: 1px solid var(--accent-blue); border-radius: 6px; cursor: pointer;\">\n          <input type=\"text\" id=\"modalColorHex\" value=\"#8CA2E6\" placeholder=\"#8CA2E6\" oninput=\"syncTextColorFromInput(this.value)\" style=\"flex: 1; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 1rem; font-family: monospace;\">\n        </div>\n      </div>\n\n      <div style=\"margin-bottom: 20px; padding: 12px; background: rgba(5,5,8,0.8); border: 1px dashed var(--accent-blue); border-radius: 8px; text-align: center;\">\n        <span style=\"font-size: 0.85rem; color: var(--text-muted); display: block; margin-bottom: 4px;\">Vista Previa de Texto:</span>\n        <div id=\"modalColorPreviewText\" style=\"font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; color: #8CA2E6; word-break: break-word;\">Ejemplo de texto con color</div>\n      </div>\n\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;\">\n        <button type=\"button\" id=\"modalColorRemoveBtn\" class=\"admin-btn\" onclick=\"removeColorFromInsertModal()\" style=\"display: none; background: rgba(255,255,255,0.08); border: 1px solid var(--border-color); color: var(--accent-light);\">Quitar Color</button>\n        <div style=\"display: flex; justify-content: flex-end; gap: 12px; margin-left: auto;\">\n          <button type=\"button\" class=\"admin-btn\" onclick=\"closeInsertColorModal()\" style=\"background: rgba(255,255,255,0.1); color: #ccc;\">Cancelar</button>\n          <button type=\"button\" class=\"admin-btn\" onclick=\"confirmInsertColorModal()\" style=\"background: var(--accent-blue); color: #fff; font-weight: bold;\">Aplicar Color</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL LIGERO PARA AÑADIR / CAMBIAR FOTO O VIDEO EN GALERÍA Y MERCH -->\n  <div id=\"galleryMediaModal\" class=\"modal\" onclick=\"if(event.target===this) closeGalleryMediaModal()\" style=\"display: none; z-index: 100001;\">\n    <div class=\"blog-modal-box\" style=\"max-width: 500px; padding: 25px;\">\n      <span class=\"close-blog-modal\" onclick=\"closeGalleryMediaModal()\">×</span>\n      <h2 id=\"galleryMediaModalTitle\" style=\"font-size: 1.45rem; margin-bottom: 14px; border-bottom: 1px solid var(--accent-blue); padding-bottom: 8px; color: var(--white);\">🖼️ Añadir Foto o Video</h2>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 14px;\">\n        <label id=\"galleryMediaUrlLabel\" style=\"color: var(--accent-light); font-size: 0.98rem; display: block; margin-bottom: 5px;\">URL de Imagen, Google Drive o YouTube / Shorts:</label>\n        <input type=\"text\" id=\"galleryMediaUrlInput\" placeholder=\"https://...\" oninput=\"handleGalleryMediaUrlInputForAura(this.value)\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 0.95rem; box-sizing: border-box;\">\n      </div>\n\n      <div id=\"galleryMediaCaptionGroup\" class=\"admin-form-group\" style=\"margin-bottom: 14px;\">\n        <label style=\"color: var(--accent-light); font-size: 0.98rem; display: block; margin-bottom: 5px;\">Pie de Foto / Título (Opcional):</label>\n        <input type=\"text\" id=\"galleryMediaCaptionInput\" placeholder=\"Ej: En vivo, 2026...\" style=\"width: 100%; padding: 10px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 0.95rem; box-sizing: border-box;\">\n      </div>\n\n      <div id=\"galleryMediaAuraGroup\" class=\"admin-form-group\" style=\"margin-bottom: 14px; padding: 10px 12px; background: rgba(5, 5, 8, 0.72); border: 1px solid rgba(90, 116, 191, 0.45); border-radius: 8px;\">\n        <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;\">\n          <label style=\"color: var(--white); font-size: 0.94rem; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; margin: 0;\">\n            <input type=\"checkbox\" id=\"galleryMediaUseAuraCheckbox\" checked onchange=\"toggleGalleryMediaUseAura(this.checked)\" style=\"width: 17px; height: 17px; accent-color: var(--accent-blue); cursor: pointer;\">\n            <span>✨ Usar color de aura extraído</span>\n          </label>\n          <span id=\"galleryMediaAuraScanStatus\" style=\"font-size: 0.76rem; color: var(--text-muted); font-style: italic;\">Escaneo único al insertar</span>\n        </div>\n        <div id=\"galleryMediaAuraControlsWrap\" style=\"display: flex; gap: 8px; align-items: center; flex-wrap: wrap; transition: opacity 0.2s ease;\">\n          <input type=\"color\" id=\"galleryMediaAuraPicker\" value=\"#5a74bf\" oninput=\"handleGalleryMediaManualAuraColor(this.value)\" style=\"width: 38px; height: 34px; padding: 2px; background: #050508; border: 1px solid var(--accent-blue); cursor: pointer; border-radius: 4px;\">\n          <input type=\"text\" id=\"galleryMediaAuraInput\" placeholder=\"#5A74BF\" oninput=\"handleGalleryMediaManualAuraText(this.value)\" style=\"flex: 1; min-width: 100px; padding: 7px 9px; background: #050508; border: 1px solid var(--accent-blue); color: #fff; font-size: 0.92rem; font-family: monospace; box-sizing: border-box;\">\n          <button type=\"button\" class=\"admin-btn\" onclick=\"rescanGalleryMediaAuraFromUrl(true)\" title=\"Extraer el color dominante de esta imagen una sola vez\" style=\"margin-top: 0; width: auto; background: rgba(90, 116, 191, 0.16); border: 1px solid var(--border-color); color: var(--accent-light); padding: 6px 9px; border-radius: 4px; font-size: 0.82rem; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; touch-action: manipulation;\">🔄 Extraer</button>\n          <button type=\"button\" class=\"admin-btn\" onclick=\"pickPixelColorForAura('galleryMediaAuraInput', 'galleryMediaAuraPicker', 'galleryMediaUrlInput')\" title=\"Tomar color exacto de un píxel de la imagen\" style=\"margin-top: 0; width: auto; background: rgba(90, 116, 191, 0.2); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 9px; border-radius: 4px; font-size: 0.82rem; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; font-weight: bold; white-space: nowrap; touch-action: manipulation;\">🧪 Pipeta</button>\n        </div>\n      </div>\n\n      <div style=\"margin-bottom: 18px; padding: 10px 12px; background: rgba(90, 116, 191, 0.08); border: 1px dashed var(--accent-blue); border-radius: 6px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;\">\n        <span style=\"color: var(--accent-light); font-size: 0.9rem;\">📁 O sube desde tu dispositivo:</span>\n        <div>\n          <input type=\"file\" id=\"galleryMediaModalFileInput\" accept=\"image/*\" multiple style=\"display: none;\" onchange=\"handleGalleryMediaModalFileChange(event)\">\n          <button type=\"button\" class=\"wysiwyg-tool-btn\" onclick=\"document.getElementById('galleryMediaModalFileInput').click()\" style=\"padding: 5px 12px; font-size: 0.82rem;\">📤 Elegir Archivo(s)</button>\n        </div>\n      </div>\n\n      <div style=\"display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap;\">\n        <button type=\"button\" class=\"admin-btn\" onclick=\"closeGalleryMediaModal()\" style=\"background: rgba(255,255,255,0.1); color: #ccc;\">Cancelar</button>\n        <button type=\"button\" id=\"galleryMediaConfirmBtn\" class=\"admin-btn\" onclick=\"confirmGalleryMediaModal()\" style=\"background: var(--accent-blue); color: #fff; font-weight: bold;\">Guardar</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- MODAL DE CONFIGURACIÓN DE CANALES DEL CARRITO (MODO EDICIÓN) -->\n  <div id=\"cartConfigModal\" class=\"modal\" onclick=\"if(event.target===this) closeCartConfigModal()\" style=\"display: none; z-index: 100001;\">\n    <div class=\"blog-modal-box\" style=\"max-width: 540px; padding: 25px;\">\n      <span class=\"close-blog-modal\" onclick=\"closeCartConfigModal()\">×</span>\n      <h2 style=\"font-size: 1.45rem; margin-bottom: 14px; border-bottom: 1px solid var(--accent-blue); padding-bottom: 8px; color: var(--white);\">🛒 Canales del Carrito</h2>\n\n      <div class=\"admin-merch-grid\" style=\"margin-bottom: 10px;\">\n        <div class=\"admin-form-group\" style=\"margin-bottom: 8px;\">\n          <label>Perfil / Chat de Instagram:</label>\n          <input type=\"text\" id=\"adminCartInstagramInput\" placeholder=\"https://www.instagram.com/blutuuuuuu\" oninput=\"updateCartConfigProp('instagramUrl', this.value)\">\n        </div>\n        <div class=\"admin-form-group\" style=\"margin-bottom: 8px;\">\n          <label>Número de WhatsApp (Opcional):</label>\n          <input type=\"text\" id=\"adminCartWhatsappInput\" placeholder=\"+57 300 000 0000\" oninput=\"updateCartConfigProp('whatsappNumber', this.value)\">\n        </div>\n      </div>\n\n      <div class=\"admin-form-group\" style=\"margin-bottom: 12px;\">\n        <label>Nota / Instrucción general:</label>\n        <input type=\"text\" id=\"adminCartNoteInput\" placeholder=\"Ej: Envíanos tu pedido por Instagram...\" oninput=\"updateCartConfigProp('noteText', this.value)\">\n      </div>\n\n      <div style=\"display: flex; flex-direction: column; gap: 8px; background: #050508; padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; margin-bottom: 18px;\">\n        <div style=\"display: flex; align-items: center; gap: 8px; flex-wrap: wrap;\">\n          <label style=\"display: flex; align-items: center; gap: 6px; color: var(--white); font-size: 0.85rem; cursor: pointer; min-width: 115px;\">\n            <input type=\"checkbox\" id=\"adminCartShowWhatsapp\" onchange=\"updateCartConfigProp('showWhatsappBtn', this.checked)\">\n            WhatsApp\n          </label>\n          <input type=\"text\" id=\"adminCartWhatsappText\" placeholder=\"Texto botón WhatsApp\" oninput=\"updateCartConfigProp('whatsappBtnText', this.value)\" style=\"flex: 1; min-width: 160px; background: #0a0c12; border: 1px solid var(--border-color); color: var(--white); padding: 5px 8px; border-radius: 4px; font-size: 0.82rem;\">\n        </div>\n        <div style=\"display: flex; align-items: center; gap: 8px; flex-wrap: wrap;\">\n          <label style=\"display: flex; align-items: center; gap: 6px; color: var(--white); font-size: 0.85rem; cursor: pointer; min-width: 115px;\">\n            <input type=\"checkbox\" id=\"adminCartShowInstagram\" onchange=\"updateCartConfigProp('showInstagramBtn', this.checked)\">\n            Instagram\n          </label>\n          <input type=\"text\" id=\"adminCartInstagramText\" placeholder=\"Texto botón Instagram\" oninput=\"updateCartConfigProp('instagramBtnText', this.value)\" style=\"flex: 1; min-width: 160px; background: #0a0c12; border: 1px solid var(--border-color); color: var(--white); padding: 5px 8px; border-radius: 4px; font-size: 0.82rem;\">\n        </div>\n        <div style=\"display: flex; align-items: center; gap: 8px; flex-wrap: wrap;\">\n          <label style=\"display: flex; align-items: center; gap: 6px; color: var(--white); font-size: 0.85rem; cursor: pointer; min-width: 115px;\">\n            <input type=\"checkbox\" id=\"adminCartShowCopy\" onchange=\"updateCartConfigProp('showCopyBtn', this.checked)\">\n            Copiar\n          </label>\n          <input type=\"text\" id=\"adminCartCopyText\" placeholder=\"Texto botón Copiar\" oninput=\"updateCartConfigProp('copyBtnText', this.value)\" style=\"flex: 1; min-width: 160px; background: #0a0c12; border: 1px solid var(--border-color); color: var(--white); padding: 5px 8px; border-radius: 4px; font-size: 0.82rem;\">\n        </div>\n        <div style=\"display: flex; align-items: center; gap: 8px; flex-wrap: wrap;\">\n          <label style=\"display: flex; align-items: center; gap: 6px; color: var(--white); font-size: 0.85rem; cursor: pointer; min-width: 115px;\">\n            <input type=\"checkbox\" id=\"adminCartShowClear\" onchange=\"updateCartConfigProp('showClearCartBtn', this.checked)\">\n            Vaciar\n          </label>\n          <input type=\"text\" id=\"adminCartClearText\" placeholder=\"Texto botón Vaciar Carrito\" oninput=\"updateCartConfigProp('clearCartBtnText', this.value)\" style=\"flex: 1; min-width: 160px; background: #0a0c12; border: 1px solid var(--border-color); color: var(--white); padding: 5px 8px; border-radius: 4px; font-size: 0.82rem;\">\n        </div>\n      </div>\n\n      <div style=\"display: flex; justify-content: flex-end;\">\n        <button type=\"button\" class=\"read-more-btn\" onclick=\"closeCartConfigModal()\" style=\"padding: 6px 18px;\">✓ Listo</button>\n      </div>\n    </div>\n  </div>";

function createElFromHTML(html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

export function ensureInlineAdminPanelsMounted() {
  if (typeof document === "undefined") return false;

  if (!document.getElementById("adminModeBanner")) {
    const header = document.querySelector("body > header");
    const banner = createElFromHTML(`
      <div id="adminModeBanner" class="admin-floating-controls" style="display: none;">
        <button type="button" class="admin-icon-btn admin-icon-save" onclick="saveMasterAdminData()" title="Guardar todos los cambios y salir del Modo Edición">
          <i class="fa-solid fa-floppy-disk"></i>
          <span>Guardar cambios</span>
        </button>
        <button type="button" class="admin-icon-btn admin-icon-exit" onclick="discardMasterAdminData()" title="No guardar cambios y salir del Modo Edición">
          <i class="fa-solid fa-xmark"></i>
          <span>No guardar cambios</span>
        </button>
      </div>
    `);
    if (header && header.parentNode) {
      header.insertAdjacentElement("afterend", banner);
    } else {
      document.body.prepend(banner);
    }
  }

  const liveH2 = document.querySelector("#liveSection .collapsible-header h2");
  if (liveH2 && !document.getElementById("liveSectionHiddenBadge")) {
    liveH2.appendChild(document.createTextNode(" "));
    liveH2.appendChild(createElFromHTML(`<span id="liveSectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const liveBody = document.getElementById("liveSectionBody");
  if (liveBody && !document.getElementById("inlineLiveAdmin")) {
    liveBody.prepend(createElFromHTML(`
      <div id="inlineLiveAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 15px; margin-top: 5px; padding: 10px 14px;">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; flex-wrap: wrap; gap: 8px;">
          <span>⚙️ Configuración Conciertos</span>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <button type="button" id="toggleLiveSectionVisibilityBtn" class="wysiwyg-tool-btn toggle-live-section-btn" onclick="toggleLiveSectionGlobalVisibility()" title="Mostrar u ocultar toda la sección Conciertos a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
            <button type="button" class="admin-btn" onclick="addLiveButtonAdmin()" style="background: var(--accent-blue); color: #fff; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold; font-family: 'Cormorant Garamond', serif; font-size: 0.95rem;">➕ Nuevo Botón</button>
          </div>
        </div>
      </div>
    `));
  }

  const musicH2 = document.querySelector("#musicSection .collapsible-header h2");
  if (musicH2 && !document.getElementById("musicSectionHiddenBadge")) {
    musicH2.appendChild(document.createTextNode(" "));
    musicH2.appendChild(createElFromHTML(`<span id="musicSectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const musicBody = document.getElementById("musicSectionBody");
  if (musicBody && !document.getElementById("inlineMusicAdmin")) {
    musicBody.prepend(createElFromHTML(`
      <div id="inlineMusicAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 12px; margin-top: 4px; padding: 8px 14px; background: rgba(9, 11, 16, 0.65);">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; gap: 10px; flex-wrap: wrap;">
          <span style="font-size: 0.85rem; color: var(--text-muted); font-family: 'Cormorant Garamond', serif; font-style: italic;">Visibilidad de Música para visitantes.</span>
          <button type="button" class="wysiwyg-tool-btn toggle-music-section-btn" onclick="toggleMusicSectionVisibility()" title="Mostrar u ocultar toda la sección de Música a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
        </div>
      </div>
    `));
  }

  const contactH2 = document.querySelector("#contactSection .collapsible-header h2");
  if (contactH2 && !document.getElementById("contactSectionHiddenBadge")) {
    contactH2.appendChild(document.createTextNode(" "));
    contactH2.appendChild(createElFromHTML(`<span id="contactSectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const contactBody = document.getElementById("contactSectionBody");
  if (contactBody && !document.getElementById("inlineContactAdmin")) {
    contactBody.prepend(createElFromHTML(`
      <div id="inlineContactAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 6px; margin-top: 0; padding: 8px 14px; background: rgba(9, 11, 16, 0.65); width: 100%; box-sizing: border-box;">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; gap: 10px; flex-wrap: wrap;">
          <span style="font-size: 0.85rem; color: var(--text-muted); font-family: 'Cormorant Garamond', serif; font-style: italic;">Visibilidad de Redes y contacto para visitantes.</span>
          <button type="button" class="wysiwyg-tool-btn toggle-contact-section-btn" onclick="toggleContactSectionVisibility()" title="Mostrar u ocultar toda la sección Redes y contacto a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
        </div>
      </div>
    `));
  }

  const merchH2 = document.querySelector("#merchSection .collapsible-header h2");
  if (merchH2 && !document.getElementById("merchSectionHiddenBadge")) {
    merchH2.appendChild(document.createTextNode(" "));
    merchH2.appendChild(createElFromHTML(`<span id="merchSectionHiddenBadge" class="admin-hidden-badge" style="display: none;">Oculto</span>`));
  }

  const merchBody = document.getElementById("merchSectionBody");
  if (merchBody && !document.getElementById("inlineMerchAdmin")) {
    merchBody.prepend(createElFromHTML(`
      <div id="inlineMerchAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 12px; margin-top: 4px; padding: 8px 14px; background: rgba(9, 11, 16, 0.65);">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; gap: 10px; flex-wrap: wrap;">
          <span style="font-size: 0.85rem; color: var(--text-muted); font-family: 'Cormorant Garamond', serif; font-style: italic;">Edita textos y precios sobre las tarjetas o abre cualquier producto para gestionar sus fotos.</span>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="wysiwyg-tool-btn toggle-merch-section-btn" onclick="toggleMerchSectionGlobalVisibility()" title="Mostrar u ocultar toda la sección de Merch a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
            <button type="button" class="wysiwyg-tool-btn" onclick="openCartConfigModal()" title="Configurar Instagram, WhatsApp y botones del carrito" style="font-size: 0.78rem; padding: 4px 10px;">🛒 Canales</button>
            <button type="button" class="read-more-btn" onclick="createNewMerchInModal()" title="Crear Nuevo Producto" style="padding: 5px 14px; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 6px;">
              ➕ Nuevo Producto
            </button>
          </div>
        </div>
      </div>
    `));
  }

  const galleryH2 = document.querySelector("#gallerySection .collapsible-header h2");
  if (galleryH2 && !document.getElementById("gallerySectionHiddenBadge")) {
    galleryH2.appendChild(document.createTextNode(" "));
    galleryH2.appendChild(createElFromHTML(`<span id="gallerySectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const galleryBody = document.getElementById("gallerySectionBody");
  if (galleryBody && !document.getElementById("inlineGalleryAdmin")) {
    galleryBody.prepend(createElFromHTML(`
      <div id="inlineGalleryAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 12px; margin-top: 4px; padding: 8px 14px; background: rgba(9, 11, 16, 0.65);">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; gap: 10px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 0.82rem; color: var(--text-muted); font-family: 'Cormorant Garamond', serif; font-style: italic;">Color pestaña:</span>
            <input type="color" id="adminGalleryColor1" class="gallery-color-orb" value="#5A74BF" oninput="syncGalleryColorLive(1, this.value)" title="Color inicial del gradiente de esta galería">
            <input type="color" id="adminGalleryColor2" class="gallery-color-orb" value="#28386B" oninput="syncGalleryColorLive(2, this.value)" title="Color final del gradiente de esta galería">
            <button type="button" class="wysiwyg-tool-btn" onclick="moveGalleryOrder(-1)" title="Mover esta galería antes" style="padding: 3px 8px; font-size: 0.76rem;">◀</button>
            <button type="button" class="wysiwyg-tool-btn" onclick="moveGalleryOrder(1)" title="Mover esta galería después" style="padding: 3px 8px; font-size: 0.76rem;">▶</button>
            <button type="button" class="wysiwyg-tool-btn" onclick="setAsFirstGallery()" title="Fijar esta galería como la primera" style="padding: 3px 8px; font-size: 0.76rem;">⭐ 1ª</button>
            <button type="button" id="btnDeleteCurrentGallery" class="wysiwyg-tool-btn is-danger" onclick="deleteCurrentGallery()" title="Eliminar la galería activa" style="padding: 3px 8px; font-size: 0.76rem;">🗑️ Galería</button>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="wysiwyg-tool-btn toggle-gallery-section-btn" onclick="toggleGallerySectionVisibility()" title="Mostrar u ocultar toda la sección de Galerías a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
            <label title="Si está activo, extrae una única vez el color de aura de cada foto al subirla; desmárcalo para subir sin aura propia" style="display: inline-flex; align-items: center; gap: 5px; font-size: 0.78rem; color: var(--accent-light); cursor: pointer; padding: 4px 8px; border: 1px solid rgba(90, 116, 191, 0.35); border-radius: 5px; background: rgba(5, 5, 8, 0.55); user-select: none;">
              <input type="checkbox" id="inlineGalleryAutoAuraCheckbox" checked style="width: 14px; height: 14px; accent-color: var(--accent-blue); cursor: pointer; margin: 0;">
              <span>✨ Aura al subir</span>
            </label>
            <input type="file" id="galleryPhotoFileInput" accept="image/*" multiple style="display: none;" onchange="handlePhotoFileUpload(event)">
            <button type="button" class="wysiwyg-tool-btn" onclick="document.getElementById('galleryPhotoFileInput').click()" title="Subir fotos desde tu dispositivo" style="padding: 5px 11px; font-size: 0.78rem;">📤 Subir Fotos</button>
            <button type="button" class="read-more-btn" onclick="openGalleryMediaModal('add')" title="Añadir foto o video de YouTube / Shorts por enlace" style="padding: 5px 14px; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 6px;">
              ➕ URL / Video
            </button>
          </div>
        </div>
      </div>
    `));
  }

  const blogH2 = document.querySelector("#blogSection .collapsible-header h2");
  if (blogH2 && !document.getElementById("blogSectionHiddenBadge")) {
    blogH2.appendChild(document.createTextNode(" "));
    blogH2.appendChild(createElFromHTML(`<span id="blogSectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const blogBody = document.getElementById("blogSectionBody");
  if (blogBody && !document.getElementById("inlineBlogAdmin")) {
    blogBody.prepend(createElFromHTML(`
      <div id="inlineBlogAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 12px; margin-top: 4px; padding: 8px 14px; background: rgba(9, 11, 16, 0.65);">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; gap: 10px; flex-wrap: wrap;">
          <span style="font-size: 0.85rem; color: var(--text-muted); font-family: 'Cormorant Garamond', serif; font-style: italic;">Edita textos directamente sobre las tarjetas o abre cualquier publicación para editarla en vivo.</span>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="wysiwyg-tool-btn toggle-blog-section-btn" onclick="toggleBlogSectionVisibility()" title="Mostrar u ocultar toda la sección de Pensamientos a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
            <button type="button" class="read-more-btn" onclick="createNewBlogInModal()" title="Crear Nueva Publicación" style="padding: 5px 14px; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 6px;">
              ➕ Nueva Publicación
            </button>
          </div>
        </div>
      </div>
    `));
  }

  const gamesHeader = document.querySelector("#gamesSection .collapsible-header");
  const gamesH2 = gamesHeader ? gamesHeader.querySelector("h2") : null;
  if (gamesH2 && !document.getElementById("gamesSectionHiddenBadge")) {
    gamesH2.appendChild(document.createTextNode(" "));
    gamesH2.appendChild(createElFromHTML(`<span id="gamesSectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const gamesBody = document.getElementById("gamesSectionBody");
  if (gamesBody && !document.getElementById("inlineGamesAdmin")) {
    gamesBody.prepend(createElFromHTML(`
      <div id="inlineGamesAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 10px; margin-top: 6px; padding: 10px 14px; background: rgba(9, 11, 16, 0.65);">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; border-bottom: none; padding-bottom: 0; gap: 10px; flex-wrap: wrap;">
          <span style="font-size: 0.86rem; color: var(--text-muted); font-family: 'Cormorant Garamond', serif; font-style: italic;">Toca "¿Por qué?", "Memorama", "6x6" o "Sopa" para editar su blog, imágenes y colores de botones.</span>
          <button type="button" class="wysiwyg-tool-btn toggle-games-section-btn" onclick="toggleGamesSectionVisibility()" title="Mostrar u ocultar toda la sección de Juegos a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
        </div>
      </div>
    `));
  }

  const commentsH2 = document.querySelector("#commentsSection .collapsible-header h2");
  if (commentsH2 && !document.getElementById("buzonSectionHiddenBadge")) {
    commentsH2.appendChild(document.createTextNode(" "));
    commentsH2.appendChild(createElFromHTML(`<span id="buzonSectionHiddenBadge" class="section-hidden-badge" style="display: none; font-size: 0.75rem; vertical-align: middle; margin-left: 8px; color: #ff6b6b; border: 1px solid #ff6b6b; padding: 2px 6px; border-radius: 4px; background: rgba(255,107,107,0.15);">[Oculto]</span>`));
  }

  const commentsContainer = document.querySelector("#commentsSectionBody .comments-container");
  if (commentsContainer && !document.getElementById("inlineCommentsAdmin")) {
    commentsContainer.prepend(createElFromHTML(`
      <div id="inlineCommentsAdmin" class="inline-admin-panel" style="display: none; margin-bottom: 15px; margin-top: 5px; padding: 10px 14px;">
        <div class="inline-admin-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0; flex-wrap: wrap; gap: 8px;">
          <span>⚙️ Configuración del Muro de visitas</span>
          <button type="button" class="wysiwyg-tool-btn toggle-buzon-section-btn" onclick="toggleBuzonVisibility(!(window.isBuzonSectionVisible !== false))" title="Mostrar u ocultar toda la sección Muro de visitas a visitantes" style="font-size: 0.78rem; padding: 4px 10px;">👁️‍🗨️ Visible</button>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin: 6px 0 0 0;">
          En modo edición puedes ocultar o mostrar mensajes individuales haciendo clic en el botón <strong>"🚫 Ocultar"</strong> de cada tarjeta.
        </p>
      </div>
    `));
  }

  const cartModalHeader = document.querySelector("#cartModal .cart-modal-header");
  if (cartModalHeader && !document.getElementById("cartModalAdminConfigWrap")) {
    cartModalHeader.appendChild(createElFromHTML(`
      <div id="cartModalAdminConfigWrap" style="display: none; margin-top: 8px;">
        <button type="button" class="wysiwyg-tool-btn" onclick="openCartConfigModal()" style="font-size: 0.78rem; padding: 4px 12px;">⚙️ Configurar Canales y Botones</button>
      </div>
    `));
  }

  window.__inlineAdminPanelsMounted = true;
  return true;
}

export function unmountInlineAdminPanels() {
  if (typeof document === "undefined") return;
  const ids = [
    "adminModeBanner",
    "liveSectionHiddenBadge",
    "inlineLiveAdmin",
    "musicSectionHiddenBadge",
    "inlineMusicAdmin",
    "contactSectionHiddenBadge",
    "inlineContactAdmin",
    "merchSectionHiddenBadge",
    "inlineMerchAdmin",
    "gallerySectionHiddenBadge",
    "inlineGalleryAdmin",
    "blogSectionHiddenBadge",
    "inlineBlogAdmin",
    "gamesSectionHiddenBadge",
    "inlineGamesAdmin",
    "buzonSectionHiddenBadge",
    "inlineCommentsAdmin",
    "cartModalAdminConfigWrap"
  ];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });
  window.__inlineAdminPanelsMounted = false;
}

export function ensureAdminModalsMounted() {
  if (typeof document === "undefined") return false;
  let root = document.getElementById("blutuAdminModalsRoot");
  if (!root) {
    root = document.createElement("div");
    root.id = "blutuAdminModalsRoot";
    root.innerHTML = ADMIN_MODALS_TEMPLATE;
    document.body.appendChild(root);
  }
  window.__adminModalsMounted = true;
  return true;
}

export function unmountAdminModals() {
  if (typeof document === "undefined") return;
  unmountInlineAdminPanels();
  const root = document.getElementById("blutuAdminModalsRoot");
  if (root) {
    root.remove();
  }
  window.__adminModalsMounted = false;
}

    export function getAdminPanelHTML() {
      return `
    <div class="admin-box">
      <h2>Gestión de Publicaciones y Secciones</h2>
      <p style="font-size: 1rem; text-align: center; color: var(--accent-light); margin-bottom: 20px; font-style: italic;">Haz clic en cualquier sección para desplegar u ocultar. Presiona Escape para salir.</p>

      <!-- SECCIÓN 1: PUBLICACIÓN (EDICIÓN INTEGRADA DIRECTA) -->
      <details class="admin-section" name="adminAccordion">
        <summary>Publicación</summary>
        <div class="admin-section-content">
          <div style="border: 1px solid var(--border-color); background: rgba(5, 5, 8, 0.45); padding: 18px;">
            <p style="font-size: 0.95rem; color: var(--accent-light); margin: 0 0 14px 0; line-height: 1.4;">
              Selecciona cualquier publicación para abrirla y editarla directamente sobre su diseño final, o crea una nueva.
            </p>
            <div class="admin-form-group" style="margin-bottom: 0;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
                <label style="font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; color: var(--accent-light); margin: 0; display: block;">Publicaciones:</label>
                <button type="button" class="admin-btn" onclick="closeAdminModal(); createNewBlogInModal()" style="background: var(--accent-blue); color: #fff; padding: 5px 14px; font-size: 0.88rem; border-radius: 4px; border: none; cursor: pointer; font-weight: bold;">➕ Nueva Publicación</button>
              </div>
              <select id="postSelect" onchange="closeAdminModal(); handlePostSelectChange(this.value)" style="width: 100%; background: #050508; border: 1px solid var(--accent-blue); color: var(--white); padding: 10px; font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; margin-bottom: 10px;"></select>
              <div id="adminPostsList" style="display: flex; flex-direction: column; gap: 8px; max-height: 280px; overflow-y: auto; padding-right: 4px; border: 1px solid rgba(90, 116, 191, 0.2); border-radius: 6px; padding: 8px; background: rgba(5,5,8,0.6);"></div>
            </div>
          </div>
        </div>
      </details>

      <!-- SECCIÓN 2: GALERÍAS (EDICIÓN INTEGRADA DIRECTA) -->
      <details class="admin-section" name="adminAccordion">
        <summary>Galerías 👁️</summary>
        <div class="admin-section-content">
          <div style="border: 1px solid var(--border-color); background: rgba(5, 5, 8, 0.45); padding: 18px;">
            <p style="font-size: 0.95rem; color: var(--accent-light); margin: 0 0 14px 0; line-height: 1.4;">
              Las galerías se editan directamente sobre sus pestañas y carrusel en la página: renombra pestañas haciendo clic en ellas, cambia sus colores o sube fotos y videos en vivo.
            </p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <button type="button" class="admin-btn" onclick="closeAdminModal(); const g = document.getElementById('gallerySection'); if(g){ if(window.collapseOtherTombstoneSections) window.collapseOtherTombstoneSections('gallerySection'); g.classList.remove('is-collapsed'); g.scrollIntoView({behavior:'smooth'}); }" style="background: var(--accent-blue); color: #fff; padding: 6px 14px; font-size: 0.88rem;">👁️ Ir a la Galería</button>
              <button type="button" class="admin-btn" onclick="closeAdminModal(); const g = document.getElementById('gallerySection'); if(g){ if(window.collapseOtherTombstoneSections) window.collapseOtherTombstoneSections('gallerySection'); g.classList.remove('is-collapsed'); } createNewGalleryInline();" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 14px; font-size: 0.88rem;">➕ Nueva Pestaña de Galería</button>
            </div>
          </div>
        </div>
      </details>

      <!-- SECCIÓN 3: GESTOR CONCIERTOS -->
      <details class="admin-section" id="adminLiveSection" name="adminAccordion">
        <summary>Gestor Conciertos 🔴</summary>
        <div class="admin-section-content">
          <p style="font-size: 0.9rem; color: var(--accent-light); margin-bottom: 12px;">
            Administra las fechas de conciertos, botones de transmisión y la descripción del apartado. Modifica sus nombres, visibilidad, enlaces y colores.
          </p>

          <div class="admin-form-group" style="margin-bottom: 12px; padding: 10px 12px; background: rgba(5, 5, 8, 0.45); border: 1px solid var(--accent-blue); border-radius: 6px;">
            <label style="color: var(--accent-light); font-size: 0.9rem; margin-bottom: 4px; display: block; font-weight: bold;">
              📝 Descripción del Apartado "Conciertos":
            </label>
            <input type="text" id="adminLiveDescInput" value="" placeholder="Escribe la descripción (o deja vacío para ocultar)" oninput="updateLiveDescriptionFromAdmin(this.value)" style="width: 100%; background: #050508; border: 1px solid var(--accent-blue); color: var(--white); padding: 8px; font-size: 0.9rem;">
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; background: rgba(13,15,20,0.6); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--border-color);">
            <span style="font-size: 0.88rem; color: var(--accent-light); font-weight: bold;">
              🔴 Botones de Conciertos
            </span>
            <div style="display: flex; gap: 6px;">
              <button type="button" onclick="toggleAllLiveCards(true)" class="btn-live-move" style="font-size: 0.78rem;">▶ Contraer Todos</button>
              <button type="button" onclick="toggleAllLiveCards(false)" class="btn-live-move" style="font-size: 0.78rem;">▼ Desplegar Todos</button>
            </div>
          </div>

          <div id="adminLiveButtonsList" class="admin-live-list"></div>

          <button type="button" class="admin-btn" onclick="addLiveButtonAdmin()" style="margin-top: 12px; background: rgba(90, 116, 191, 0.2); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 8px 14px; font-size: 0.9rem;">
            ➕ Agregar Nuevo Botón de Concierto
          </button>
        </div>
      </details>

      <!-- SECCIÓN 4: MERCH (EDICIÓN INTEGRADA DIRECTA) -->
      <details class="admin-section" id="adminMerchSection" name="adminAccordion">
        <summary>Merch 🛍️</summary>
        <div class="admin-section-content">
          <div style="border: 1px solid var(--border-color); background: rgba(5, 5, 8, 0.45); padding: 18px;">
            <p style="font-size: 0.95rem; color: var(--accent-light); margin: 0 0 14px 0; line-height: 1.4;">
              Edita nombres, precios, etiquetas y categorías directamente sobre las tarjetas de Merch, o abre cualquier producto para gestionar su carrusel de fotos.
            </p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <button type="button" class="admin-btn" onclick="closeAdminModal(); const m = document.getElementById('merchSection'); if(m){ if(window.collapseOtherTombstoneSections) window.collapseOtherTombstoneSections('merchSection'); m.classList.remove('is-collapsed'); m.scrollIntoView({behavior:'smooth'}); }" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 14px; font-size: 0.88rem;">🛍️ Ir a Merch</button>
              <button type="button" class="admin-btn" onclick="closeAdminModal(); createNewMerchInModal()" style="background: var(--accent-blue); color: #fff; padding: 6px 14px; font-size: 0.88rem; font-weight: bold;">➕ Nuevo Producto</button>
              <button type="button" class="admin-btn" onclick="closeAdminModal(); openCartConfigModal()" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 14px; font-size: 0.88rem;">🛒 Configurar Canales</button>
            </div>
          </div>
        </div>
      </details>

      <!-- SECCIÓN 5: JUEGOS -->
      <details class="admin-section" id="adminGamesSection" name="adminAccordion">
        <summary>Juegos 🎮</summary>
        <div class="admin-section-content">
          <div style="border: 1px solid var(--border-color); background: rgba(5, 5, 8, 0.45); padding: 16px;">
            <p style="font-size: 0.92rem; color: var(--accent-light); margin: 0 0 12px 0; line-height: 1.4;">
              Edita directamente los blogs de "¿Por qué?", "Memorama" (incluyendo sus 10 imágenes de parejas y colores de botones), "6x6" y "Sopa", u oculta la sección para visitantes.
            </p>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="admin-btn" onclick="closeAdminModal(); openGameBlogModal('why')" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 12px; font-size: 0.85rem;">✏️ Editar "¿Por qué?"</button>
              <button type="button" class="admin-btn" onclick="closeAdminModal(); openGameBlogModal('memorama')" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 12px; font-size: 0.85rem;">🃏 Editar Memorama</button>
              <button type="button" class="admin-btn" onclick="closeAdminModal(); openGameBlogModal('sixbysix')" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 12px; font-size: 0.85rem;">🔢 Editar 6x6</button>
              <button type="button" class="admin-btn" onclick="closeAdminModal(); openGameBlogModal('wordhunt')" style="background: rgba(90,116,191,0.22); border: 1px solid var(--accent-blue); color: var(--accent-light); padding: 6px 12px; font-size: 0.85rem;">🔤 Editar Sopa</button>
              <button type="button" class="wysiwyg-tool-btn toggle-games-section-btn" onclick="toggleGamesSectionVisibility()" style="font-size: 0.85rem; padding: 6px 14px;">🙈 Ocultar sección</button>
            </div>
          </div>
        </div>
      </details>

      <!-- SECCIÓN 6: GESTOR DE MURO DE VISITAS (COMENTARIOS) -->
      <details class="admin-section" id="adminCommentsSection" name="adminAccordion" ontoggle="if(this.open) refreshAdminCommentsList()">
        <summary>Gestor del Muro de visitas (Comentarios y Respuestas) ✉️</summary>
        <div class="admin-section-content">
          <p style="font-size: 0.9rem; color: var(--accent-light); margin-bottom: 12px;">
            Administra la visibilidad del Muro de visitas, responde directamente como Blutu con el logo oficial a cualquier mensaje de los usuarios, y modera comentarios para ocultarlos o mostrarlos al público.
          </p>

          <div class="admin-form-group" style="margin-bottom: 14px; padding: 10px 12px; background: rgba(5, 5, 8, 0.45); border: 1px solid var(--accent-blue); border-radius: 6px;">
            <label style="color: var(--accent-light); font-size: 0.92rem; margin-bottom: 4px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: bold;">
              <input type="checkbox" id="adminBuzonVisibleInput" onchange="toggleBuzonVisibility(this.checked)" style="cursor: pointer; transform: scale(1.15);">
              <span>Mostrar sección "Muro de visitas" a los visitantes</span>
            </label>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin: 4px 0 0 24px;">
              Si desmarcas esta casilla, la sección Muro de visitas estará completamente oculta para los visitantes regulares.
            </p>
          </div>

          <div style="background: rgba(13, 15, 20, 0.85); border: 1px solid var(--accent-blue); padding: 12px; border-radius: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <span style="font-size: 0.9rem; color: var(--accent-light); font-weight: bold;">
                💬 Respuestas y Moderación de Mensajes del Muro de visitas:
              </span>
              <button type="button" onclick="refreshAdminCommentsList()" class="btn-live-move" style="font-size: 0.78rem;">🔄 Actualizar Lista</button>
            </div>
            <div id="adminCommentsListContainer" style="max-height: 480px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 4px;">
              <!-- Se renderiza dinámicamente -->
            </div>
          </div>
        </div>
      </details>

      <div style="margin-top: 25px; padding-top: 18px; border-top: 1px solid var(--accent-blue); text-align: center;">
        <div class="master-global-actions-row">
          <button type="button" class="master-save-btn" onclick="saveMasterAdminData()">
            💾 GUARDAR CAMBIOS
          </button>
          <button type="button" class="master-discard-btn" onclick="discardMasterAdminData()">
            ✕ NO GUARDAR CAMBIOS
          </button>
        </div>
        <p style="font-size: 0.88rem; color: var(--accent-light); margin-top: 8px; font-style: italic;">
          Guarda todos los cambios en tiempo real o sal del modo edición descartando las modificaciones.
        </p>
        <div style="margin-top: 12px;">
          <button type="button" onclick="downloadBackupIndexHtml()" style="background: transparent; color: var(--text-muted); border: 1px dashed var(--border-color); padding: 5px 12px; font-size: 0.82rem; cursor: pointer; border-radius: 4px; transition: all 0.2s ease;">
            📥 Descargar respaldo index.html (Ligero)
          </button>
          <button type="button" onclick="downloadBackupSiteDataJson()" style="background: transparent; color: var(--text-muted); border: 1px dashed var(--border-color); padding: 5px 12px; font-size: 0.82rem; cursor: pointer; border-radius: 4px; margin-left: 8px; transition: all 0.2s ease;">
            📦 Descargar respaldo JSON
          </button>
        </div>
      </div>
    </div>
  `;
    }

window.ensureInlineAdminPanelsMounted = ensureInlineAdminPanelsMounted;
window.unmountInlineAdminPanels = unmountInlineAdminPanels;
window.ensureAdminModalsMounted = ensureAdminModalsMounted;
window.unmountAdminModals = unmountAdminModals;
window.getAdminPanelHTML = getAdminPanelHTML;
