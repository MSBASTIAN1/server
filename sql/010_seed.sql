INSERT INTO roles (name, description) VALUES
('admin','Administrador'),
('user','Usuario estándar')
ON CONFLICT (name) DO NOTHING;


INSERT INTO permissions (name) VALUES
('roles.read'), ('roles.create'), ('roles.update'), ('roles.delete'),
('permissions.read'), ('permissions.create'), ('permissions.update'), ('permissions.delete')
ON CONFLICT (name) DO NOTHING;


-- otorgar todos los permisos al rol admin
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r CROSS JOIN permissions p
WHERE r.name='admin'
ON CONFLICT DO NOTHING;