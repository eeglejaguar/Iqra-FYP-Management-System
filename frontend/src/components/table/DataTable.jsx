"use client";

import {
  MRT_GlobalFilterTextField,
  MRT_TableBodyCellValue,
  MRT_TablePagination,
  MRT_ToolbarAlertBanner,
  flexRender,
  useMaterialReactTable,
} from 'material-react-table';
import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Container, Row, Col } from 'react-bootstrap';
import { gradientColor } from '../../globals/variables/colors';

const DataTable = ({ columns, data, children }) => {
  const table = useMaterialReactTable({
    columns,
    data,
    enableColumnResizing: true,
    columnResizeMode: 'onChange', // or 'onChange'
    globalFilterFn: 'contains',
    enableRowNumbers: true,
    initialState: {
      pagination: { pageSize: 100, pageIndex: 0 },
      showGlobalFilter: true,
    },
    muiPaginationProps: {
      rowsPerPageOptions: [10, 50, 100],
      variant: 'outlined',
    },
    paginationDisplayMode: 'pages',
  });

  return (
    <Container fluid>
      <Row>
        <Col xs={12}>
          <Stack sx={{ m: { xs: '1rem 0', md: '1rem 0' } }}>

            {/* Top Controls */}
            <Row className="gy-2 align-items-center flex-md-row flex-column-reverse mb-2">
              <Col xs={12} md={6} 
                className="d-md-block d-flex justify-content-md-end justify-content-center"
              >
                <MRT_GlobalFilterTextField 
                // style={{
                //   width: "200px"
                // }} 
                table={table} />
              </Col>

              <Col
                xs={12}
                md={6}
                style={{
                display: 'flex',
                justifyContent: 'end', // Center on all screens by default
              }}
                className="d-flex justify-content-md-end justify-content-center"
              >
                {children}

                {/* <MRT_TablePagination table={table} /> */}
              </Col>
            </Row>

            {/* Table */}
            <TableContainer
              sx={{
                overflowX: 'auto',
                borderRadius: 1,
                height: "500px",
                border: "1px solid gray"
              }}
            >
              <Table
                sx={{
                  tableLayout: 'fixed',
                  minWidth: '900px', // forces scroll on mobile
                  width: '100%',
                }}
              >
                {/* Header */}
                <TableHead
                  sx={{
                    background: gradientColor,
                    position: 'sticky',
                    top: 0,
                    zIndex: 5,
                  }}
                >
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableCell
                          key={header.id}
                          align="center"
                          variant="head"
                          sx={{
                            minWidth: 'max-content', // This is what you want
                            width: header.getSize(),
                            // minWidth: "max-content",
                            // width: header.getSize(),
                            position: 'relative',
                            userSelect: 'none',
                            color: 'white',
                            fontSize: { xs: '0.75rem', md: '1rem' },
                            padding: { xs: '6px', md: '12px' },
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                              header.column.columnDef.Header ??
                              header.column.columnDef.header,
                              header.getContext(),
                            )}

                          {/* Resize Handle */}
                          {header.column.getCanResize() && (
                            <Box
                              onMouseDown={header.getResizeHandler()}
                              onTouchStart={header.getResizeHandler()}
                              sx={{
                                position: 'absolute',
                                right: 0,
                                top: '4px',
                                height: '85%',
                                width: '6px',
                                cursor: 'col-resize',
                                borderRadius: '4px',
                                zIndex: 10,
                                backgroundColor: header.column.getIsResizing()
                                  ? 'primary.main'
                                  : 'rgba(255,255,255,0.3)',
                                '&:hover': {
                                  backgroundColor: 'primary.light',
                                },
                              }}
                            />
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableHead>

                {/* Body */}
                <TableBody>
                  {table.getRowModel().rows.map((row, rowIndex) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          align="center"
                          variant="body"
                          sx={{
                            minWidth: "100",
                            width: cell.column.getSize(),
                            maxWidth: cell.column.getSize(),
                            fontSize: { xs: '0.75rem', md: '0.9rem' },
                            padding: { xs: '3px', md: '9px' },
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <MRT_TableBodyCellValue
                            cell={cell}
                            table={table}
                            staticRowIndex={rowIndex}
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Row className="align-items-center mb-2">
              <Col
                xs={12}
                md={12}
                className="d-flex justify-content-md-end"
              >
                <MRT_TablePagination table={table} />
              </Col>
            </Row>

            <MRT_ToolbarAlertBanner stackAlertBanner table={table} />
          </Stack>
        </Col>
      </Row>
    </Container>
  )
}

export default DataTable