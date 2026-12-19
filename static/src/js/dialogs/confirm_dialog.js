/** @odoo-module **/

import { Component, proxy, useProps, t } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";
import { useService } from "@web/core/utils/hooks";

export class ConfirmDialog extends Component {
    static template = "odoo_onedrive_integration.ConfirmDialog";
    static components = { Dialog };

    props = useProps({
        close: t.function(),
        title: t.string().optional(),
        message: t.string(),
        description: t.string().optional(),
        icon: t.string().optional(),
        danger: t.boolean().optional(),
        confirmLabel: t.string().optional(),
        cancelLabel: t.string().optional(),
        onConfirm: t.function(),
    });

    setup() {
        this.notification = useService("notification");

        this.state = proxy({
            loading: false,
        });
    }

    async confirm() {
        if (this.state.loading) {
            return;
        }

        this.state.loading = true;

        try {
            const result = await this.props.onConfirm();

            if (result === false) {
                return;
            }

            this.props.close();
        } catch (error) {
            console.error(
                "[Microsoft 365] Error en confirmación:",
                error
            );

            this.notification.add(
                error?.data?.message ||
                error?.message ||
                "No se pudo completar la operación.",
                {
                    type: "danger",
                }
            );
        } finally {
            this.state.loading = false;
        }
    }

    cancel() {
        if (!this.state.loading) {
            this.props.close();
        }
    }
}
