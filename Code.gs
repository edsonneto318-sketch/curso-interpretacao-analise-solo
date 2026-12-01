/**
 * Backend simples para receber comprovantes enviados pela página GitHub Pages.
 * O script grava os arquivos na pasta Google Drive definida em FOLDER_ID.
 * Implantar como Aplicativo da Web, executando como o proprietário.
 */
const FOLDER_ID = '1DPBCuAnGBRHblGhBfKn69O3-ITNVKUWS';
const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];


/** Execute manualmente uma vez no editor para conceder/validar a permissão do Drive. */
function authorizeDriveAccess() {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  Logger.log('Pasta configurada: ' + folder.getName());
}

function doGet() {
  return jsonResponse({ ok: true, service: 'AgroSolo2 - recebimento de comprovantes', status: 'online' });
}

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};

    // Campo invisível anti-spam: usuários reais não o preenchem.
    if (p.website) {
      return jsonResponse({ ok: false, message: 'Solicitação inválida.' });
    }
    if (p.action !== 'upload') {
      throw new Error('Ação de envio não reconhecida.');
    }

    const fullName = cleanText(p.fullName, 140);
    const education = cleanText(p.education, 120);
    const phone = cleanText(p.phone, 40);
    const email = cleanText(p.email, 160);
    const originalName = cleanText(p.fileName, 160) || 'comprovante';
    const mimeType = String(p.mimeType || '').toLowerCase();
    const base64 = String(p.fileBase64 || '');

    if (!fullName || !education || !phone || !email) {
      throw new Error('Preencha todos os dados obrigatórios da matrícula.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('E-mail inválido.');
    }
    if (ALLOWED_MIME_TYPES.indexOf(mimeType) === -1) {
      throw new Error('Formato de arquivo não permitido.');
    }
    if (!base64) {
      throw new Error('Comprovante não recebido.');
    }

    // Base64 aumenta aproximadamente 33% o tamanho do arquivo.
    if (base64.length > Math.ceil(MAX_BYTES * 1.38)) {
      throw new Error('O arquivo excede o limite permitido de 6 MB.');
    }

    const bytes = Utilities.base64Decode(base64);
    if (bytes.length > MAX_BYTES) {
      throw new Error('O arquivo excede o limite permitido de 6 MB.');
    }

    const safeStudent = fullName
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .substring(0, 60) || 'aluno';
    const extension = extensionForMime(mimeType);
    const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd_HHmmss');
    const finalName = 'Matricula_' + safeStudent + '_' + timestamp + extension;
    const blob = Utilities.newBlob(bytes, mimeType, finalName);

    const folder = DriveApp.getFolderById(FOLDER_ID);
    const file = folder.createFile(blob);
    file.setDescription([
      'Comprovante de matrícula - Curso Interpretação de Análise do Solo',
      'Nome: ' + fullName,
      'Formação: ' + education,
      'WhatsApp: ' + phone,
      'E-mail: ' + email,
      'Arquivo original: ' + originalName,
      'Recebido em: ' + new Date().toISOString()
    ].join('\n'));

    return jsonResponse({ ok: true, fileId: file.getId(), fileName: finalName });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return jsonResponse({ ok: false, message: String(err && err.message ? err.message : err) });
  }
}

function extensionForMime(mimeType) {
  const map = {
    'application/pdf': '.pdf',
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/webp': '.webp'
  };
  return map[mimeType] || '.bin';
}

function cleanText(value, maxLength) {
  return String(value || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().substring(0, maxLength);
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
