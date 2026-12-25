// What a resume may be. The form checks this before sending, and the server checks it again with the file's contents.
export const resumeError = 'Upload a PDF or DOCX under 5 MB'
const MOST_BYTES = 5 * 1024 * 1024

export const looksLikeResume = ({ name, size }: File) => /\.(pdf|docx)$/i.test(name) && size > 0 && size <= MOST_BYTES

/** The file chosen in a form. A file field left empty still sends an empty file, called nothing in the browser and "undefined" on the server. */
export function chosenResume(form: FormData) {
  const file = form.get('resume')
  return file instanceof File && (file.size > 0 || file.name.includes('.')) ? file : undefined
}
