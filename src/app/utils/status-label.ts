function getStatusLabel(status: string) {
  if (status === 'to_read') {
    return 'To read';
  }
  if (status === 'reading') {
    return 'Reading';
  }
  if (status === 'completed') {
    return 'Completed';
  }
  if (status === 'abandoned') {
    return 'Abandoned';
  }
  return 0;
}

export default getStatusLabel;
