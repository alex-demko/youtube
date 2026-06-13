{{- /* Return the chart name, truncated to 63 chars to satisfy Kubernetes naming rules. */ -}}
{{- define "mini-app.name" -}}
{{ include "mini-app.chart" . | trunc 63 | trimSuffix "-" }}
{{- end -}}

{{- /* Build a full release name by combining the Helm release name and chart name. */ -}}
{{- define "mini-app.fullname" -}}
{{- $name := default .Chart.Name .Values.nameOverride -}}  {{/* allow overrides via values.yaml */}}
{{- printf "%s-%s" .Release.Name $name | trunc 63 | trimSuffix "-" -}}
{{- end -}}

{{- /* Helper that prints <chart-name>-<chart-version> for labeling resources. */ -}}
{{- define "mini-app.chart" -}}
{{ .Chart.Name }}-{{ .Chart.Version }}
{{- end -}}
