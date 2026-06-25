const TableRow = (props) => {
  const Cell = props.isHead === '1' ? 'th' : 'td';

  return (
    <>
      {props.row.map((item, index) => (
        <Cell key={index}>{item}</Cell>
      ))}
    </>
  );
};

export default TableRow;
